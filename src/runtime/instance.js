import { id, addonType } from "../../config.caw.js";
import AddonTypeMap from "../../template/addonTypeMap.js";

export default function (parentClass) {
  return class extends parentClass {
    // Static conversion maps for fire modes and reload types
    static FIRE_MODE = {
      "single": 0,
      "automatic": 1,
      "auto": 1,
      "burst": 2,
      "charge": 3,
      "spin_up": 4
    };
    
    static FIRE_MODE_TO_STRING = ["single", "automatic", "burst", "charge", "spin_up"];
    
    static RELOAD_TYPE = {
      "magazine": 0,
      "per_bullet": 1,
      "speed_reload": 2,
      "passive_reload": 3,
      "overheat": 4
    };
    
    static RELOAD_TYPE_TO_STRING = ["magazine", "per_bullet", "speed_reload", "passive_reload", "overheat"];

    // Items of the "Ammo" lists in Set ammo and Compare ammo
    static AMMO_KIND = ["current", "max", "reserve"];

    constructor() {
      super();
      const props = this._getInitProperties() || [];
      
      // Weapon settings from properties
      this._maxAmmo = Number(props[0]) || 30;
      this._currentAmmo = Number(props[1] ?? 30); // 0 is a valid choice: the weapon starts empty
      this._fireRate = Number(props[2]) || 0.1;
      
      // Convert fire mode - can be index number or string
      const fireModeValue = props[3];
      if (typeof fireModeValue === "number") {
        // Property returned index, use it directly
        this._fireMode = fireModeValue;
      } else {
        // Property returned string key, convert to number
        const fireModeStr = String(fireModeValue).toLowerCase();
        this._fireMode = this.constructor.FIRE_MODE[fireModeStr] ?? 0;
      }
      
      this._burstCount = Number(props[4]) || 3;
      this._burstDelay = Number(props[5]) || 0.05;
      this._reloadTime = Number(props[6] ?? 2.0); // 0 is a valid choice: reload at once
      
      // Convert reload type - can be index number or string, store as number
      const reloadTypeValue = props[7];
      if (typeof reloadTypeValue === "number") {
        // Property returned index, use it directly
        this._reloadType = reloadTypeValue;
      } else {
        // Property returned string key, convert to number
        const reloadTypeStr = String(reloadTypeValue).toLowerCase();
        this._reloadType = this.constructor.RELOAD_TYPE[reloadTypeStr] ?? 0;
      }
      
      this._autoReload = Boolean(props[8]);
      
      // Reserve ammo is infinite (-1) by default
      this._reserveAmmo = Math.max(-1, Math.floor(Number(props[9] ?? -1)));
      
      this._chargeTime = Math.max(0, Number(props[10] ?? 1)); // Charge and Spin-up fire modes
      this._bulletsPerShot = Math.max(1, Math.floor(Number(props[11] ?? 1)));
      this._spread = Math.max(0, Number(props[12] ?? 0)); // Degrees
      
      // Internal state
      this._fireCooldown = 0;
      this._isReloading = false;
      this._reloadTimer = 0;
      this._reloadStartAmmo = 0; // Ammo when the current reload started, for reload progress
      this._burstShotsRemaining = 0;
      this._burstTimer = 0;
      this._passiveReloadAccumulator = 0; // Tracks fractional ammo for passive reload
      this._passiveReloadActive = false; // Tracks if passive reload is currently active
      this._charge = 0; // Charge or spin, 0 to 1
      this._isCharging = false; // Charge fire mode: Fire is being held
      this._fireHeld = false; // Fire was used since the last tick (Charge and Spin-up)
      this._spinCooldown = 0; // Length of the last Spin-up cooldown
      this._spreadAngle = 0; // Angle of the bullet that On fired is running for

      // Enable ticking for timer updates
      this._setTicking(true);
    }

    _tick() {
      // Performance optimization: Early return if nothing is active
      if (this._fireCooldown <= 0 && 
          !this._isReloading && 
          this._burstShotsRemaining <= 0 && 
          !(this._reloadType === 3 && this._currentAmmo < this._maxAmmo) &&
          !(this._reloadType === 4 && this._currentAmmo < this._maxAmmo) &&
          !this._isCharging && !this._fireHeld && this._charge <= 0) {
        return;
      }
      
      // Get delta-time from the associated instance, to take in to account the instance's own time scale
      const dt = this.instance.dt;
      
      // Update fire cooldown
      if (this._fireCooldown > 0) {
        this._fireCooldown -= dt;
        if (this._fireCooldown < 0) {
          this._fireCooldown = 0;
        }
      }
      
      // Handle passive reload - regenerate ammo over time
      if (this._reloadType === 3 && this._currentAmmo < this._maxAmmo) {
        // Trigger OnReloadStart when passive reload begins
        if (!this._passiveReloadActive) {
          this._passiveReloadActive = true;
          this._trigger("OnReloadStart");
        }
        
        // Use _reloadTime as seconds per bullet (e.g., 2.0 = 1 bullet every 2 seconds)
        const reloadRate = this._reloadTime > 0 ? (1.0 / this._reloadTime) : 1.0; // bullets per second
        this._passiveReloadAccumulator += reloadRate * dt;
        
        // Add whole bullets when accumulator reaches 1.0
        if (this._passiveReloadAccumulator >= 1.0) {
          const bulletsToAdd = Math.floor(this._passiveReloadAccumulator);
          this._passiveReloadAccumulator -= bulletsToAdd;
          
          const oldAmmo = this._currentAmmo;
          this._currentAmmo = Math.min(this._currentAmmo + bulletsToAdd, this._maxAmmo);
          
          // Trigger partial reload for each bullet added
          if (this._currentAmmo > oldAmmo) {
            this._trigger("OnPartialReload");
            
            // If we reached max, trigger reload complete
            if (this._currentAmmo >= this._maxAmmo) {
              this._passiveReloadAccumulator = 0;
              this._passiveReloadActive = false;
              this._trigger("OnReloadComplete");
            }
          }
        }
      } else if (this._passiveReloadActive) {
        // Reset passive reload flag when at max ammo or reload type changed
        this._passiveReloadActive = false;
      }
      
      this._tickOverheat(dt);
      
      // Handle reload based on type
      if (this._isReloading && this._reloadType !== 4) {
        this._reloadTimer -= dt;
        if (this._reloadTimer <= 0) {
          if (this._reloadType === 1) {
            this._reloadOneBullet();
          } else {
            this._completeReload();
          }
        }
      }
      
      // Handle burst fire timing
      if (this._burstShotsRemaining > 0 && this._burstTimer > 0) {
        this._burstTimer -= dt;
        if (this._burstTimer <= 0) {
          this._fireBurstShot();
        }
      }
      
      this._tickCharge(dt);
    }

    // Overheat: Max ammo is the number of shots until the weapon is too hot.
    // It cools down while it is not firing, and is locked while it cools down from too hot.
    _tickOverheat(dt) {
      if (this._reloadType !== 4) return;
      if (!this._isReloading && (this._maxAmmo === -1 || this._currentAmmo >= this._maxAmmo)) return;
      
      const isFiring = this._fireCooldown > 0 || this._burstShotsRemaining > 0 || this._isCharging;
      if (!this._isReloading) {
        if (this._currentAmmo <= 0 && this._burstShotsRemaining <= 0) {
          this.startReload(); // Too hot
        } else if (isFiring) {
          return;
        }
      }
      
      if (this._maxAmmo !== -1) {
        // Reload time is the time to cool down completely
        this._passiveReloadAccumulator += this._reloadTime > 0 ? this._maxAmmo / this._reloadTime * dt : this._maxAmmo;
        const cooled = Math.floor(this._passiveReloadAccumulator);
        this._passiveReloadAccumulator -= cooled;
        this._currentAmmo = Math.min(this._currentAmmo + cooled, this._maxAmmo);
      }
      
      if (this._maxAmmo === -1 || this._currentAmmo >= this._maxAmmo) {
        this._passiveReloadAccumulator = 0;
        if (this._isReloading) {
          this._isReloading = false;
          this._reloadTimer = 0;
          this._trigger("OnReloadComplete");
        }
      }
    }

    // Charge and Spin-up: Fire has to be used every tick to keep going, so letting go of
    // the button needs no extra events.
    _tickCharge(dt) {
      // Keep everything as it is while the game is paused (time scale 0)
      if (dt <= 0) return;
      
      const isHeld = this._fireHeld;
      this._fireHeld = false;
      const step = this._chargeTime > 0 ? dt / this._chargeTime : 1;
      
      if (this._fireMode === 3) {
        if (!this._isCharging) return;
        if (isHeld) {
          this._charge = Math.min(1, this._charge + step);
        } else {
          // Let go: fire. ChargeProgress still has the charge while On fired runs.
          this._isCharging = false;
          this._fireSingleShot();
          this._charge = 0;
        }
      } else if (this._fireMode === 4) {
        this._charge = isHeld ? Math.min(1, this._charge + step) : Math.max(0, this._charge - step);
      } else {
        this._isCharging = false;
        this._charge = 0;
      }
    }

    // How hot an Overheat weapon is, 0 to 1
    getHeat() {
      if (this._reloadType !== 4 || this._maxAmmo <= 0) return 0;
      return Math.min(1, Math.max(0, 1 - (this._currentAmmo + this._passiveReloadAccumulator) / this._maxAmmo));
    }

    // Start waiting for the next shot. Spin-up starts at a fifth of the speed.
    _startFireCooldown() {
      this._fireCooldown = this._fireMode === 4 ? this._fireRate / (0.2 + 0.8 * this._charge) : this._fireRate;
      this._spinCooldown = this._fireCooldown;
    }

    // Trigger On fired once for every bullet of the shot
    _triggerFired() {
      const count = this._bulletsPerShot;
      const spread = this._spread;
      for (let i = 0; i < count; i++) {
        if (spread <= 0) {
          this._spreadAngle = 0;
        } else if (count === 1) {
          this._spreadAngle = (this.runtime.random() - 0.5) * spread;
        } else {
          // Spread the bullets evenly. A full circle leaves no double bullet at the end.
          this._spreadAngle = spread >= 360 ? i * 360 / count : (i / (count - 1) - 0.5) * spread;
        }
        this._trigger("OnFire");
      }
      this._spreadAngle = 0;
    }

    _trigger(method) {
      super._trigger(self.C3[AddonTypeMap[addonType]][id].Cnds[method]);
    }

    // Check if weapon can fire
    canFire() {
      if (this._fireCooldown > 0) return false;
      if (this._isReloading) return false;
      if (this._maxAmmo !== -1 && this._currentAmmo <= 0) return false; // Skip ammo check for infinite ammo
      if (this._burstShotsRemaining > 0) return false;
      return true;
    }

    // Fire a single shot
    _fireSingleShot() {
      // Infinite ammo check
      if (this._maxAmmo === -1) {
        this._startFireCooldown();
        this._triggerFired();
        return true;
      }
      
      if (this._currentAmmo <= 0) {
        this._trigger("OnEmpty");
        if (this._autoReload) {
          this.startReload();
        }
        return false;
      }
      
      this._currentAmmo--;
      this._startFireCooldown();
      
      // Trigger fire event
      this._triggerFired();
      
      return true;
    }

    // Fire the weapon based on current fire mode
    fire() {
      if (this._fireMode === 3 || this._fireMode === 4) {
        this._fireHeld = true;
        if (this._isCharging) return false; // Already charging, fires when let go
      }
      
      // An Overheat weapon that is empty is too hot, not out of ammo
      if (this._reloadType === 4 && this._currentAmmo <= 0 && this._maxAmmo !== -1) return false;
      
      if (!this.canFire()) {
        // Trigger OnEmpty if we're out of ammo and not reloading
        if (this._maxAmmo !== -1 && this._currentAmmo <= 0 && !this._isReloading) {
          this._trigger("OnEmpty");
          if (this._autoReload) {
            this.startReload();
          }
        }
        return false;
      }
      
      // Fire based on mode
      switch (this._fireMode) {
        case 0: // Single shot
        case 1: // Automatic
          return this._fireSingleShot();
        case 2: // Burst fire
          return this._startBurst();
        case 3: // Charge: fires when Fire is no longer used
          this._isCharging = true;
          this._charge = 0;
          return true;
        default:
          return this._fireSingleShot();
      }
    }

    // Start burst fire
    _startBurst() {
      if (this._burstShotsRemaining > 0) return false;
      
      // Infinite ammo check
      if (this._maxAmmo === -1) {
        this._fireCooldown = this._fireRate;
        this._burstShotsRemaining = this._burstCount;
        this._fireBurstShot();
        return true;
      }
      
      // Check ammo only once for the entire burst
      if (this._currentAmmo <= 0) {
        this._trigger("OnEmpty");
        if (this._autoReload) {
          this.startReload();
        }
        return false;
      }
      
      // Consume one ammo for the entire burst
      this._currentAmmo--;
      this._fireCooldown = this._fireRate;
      
      this._burstShotsRemaining = this._burstCount;
      this._fireBurstShot();
      return true;
    }

    // Fire a single shot in burst mode
    _fireBurstShot() {
      if (this._burstShotsRemaining <= 0) {
        this._burstTimer = 0;
        return;
      }
      
      // Trigger fire event for each shot in burst
      this._triggerFired();
      this._burstShotsRemaining--;
      
      if (this._burstShotsRemaining > 0) {
        this._burstTimer = this._burstDelay;
      } else {
        this._burstTimer = 0;
      }
    }

    // Start reload
    startReload() {
      if (this._isReloading) return false;
      if (this._currentAmmo >= this._maxAmmo) return false;
      
      // Speed reload: check if we have reserve ammo available
      if (this._reloadType === 2) {
        // If reserves are -1 (infinite) or we have ammo, allow reload
        if (this._reserveAmmo !== -1 && this._reserveAmmo < this._maxAmmo) {
          return false; // Not enough reserve ammo
        }
      }
      
      this._isReloading = true;
      if (this._isCharging) {
        // A reload cancels the charge
        this._isCharging = false;
        this._charge = 0;
      }
      this._reloadStartAmmo = this._currentAmmo;
      
      // For per-bullet reload, divide total reload time by max ammo
      if (this._reloadType === 1 && this._maxAmmo > 0) {
        this._reloadTimer = this._reloadTime / this._maxAmmo;
      } else {
        this._reloadTimer = this._reloadTime;
      }
      
      this._trigger("OnReloadStart");
      
      return true;
    }

    // Reload one bullet (for per-bullet reload type)
    _reloadOneBullet() {
      this._trigger("OnPartialReloadStart");
      // Ammo picked up during the reload may already have filled the weapon
      if (this._currentAmmo < this._maxAmmo) this._currentAmmo++;
      this._trigger("OnPartialReload");
      
      if (this._currentAmmo >= this._maxAmmo) {
        this._isReloading = false;
        this._reloadTimer = 0;
        this._trigger("OnReloadComplete");
      } else {
        // Continue reloading next bullet using divided reload time
        this._reloadTimer = this._maxAmmo > 0 ? (this._reloadTime / this._maxAmmo) : this._reloadTime;
      }
    }

    // Complete reload
    _completeReload() {
      if (this._reloadType === 2) {
        // Speed reload: discard remaining ammo and reload from reserves
        const ammoNeeded = this._maxAmmo;
        
        if (this._reserveAmmo === -1) {
          // Infinite reserves
          this._currentAmmo = this._maxAmmo;
        } else {
          // Limited reserves
          const ammoToLoad = Math.min(ammoNeeded, this._reserveAmmo);
          this._reserveAmmo -= ammoToLoad;
          this._currentAmmo = ammoToLoad;
        }
      } else {
        // Standard magazine reload
        this._currentAmmo = this._maxAmmo;
      }
      
      this._isReloading = false;
      this._reloadTimer = 0;
      this._trigger("OnReloadComplete");
    }

    // Cancel reload
    cancelReload() {
      if (!this._isReloading) return false;
      
      this._isReloading = false;
      this._reloadTimer = 0;
      
      return true;
    }

    // Set the current, max or reserve ammo. "which" is a list index, or a name from a script.
    setAmmoAmount(which, amount) {
      const kind = this.constructor.AMMO_KIND[which] ?? which;
      
      if (kind === "reserve") {
        this._reserveAmmo = amount < 0 ? -1 : Math.floor(amount);
      } else if (kind === "max") {
        this._maxAmmo = amount < 0 ? -1 : Math.max(1, amount);
        if (this._maxAmmo !== -1) {
          this._currentAmmo = Math.min(this._currentAmmo, this._maxAmmo);
        }
      } else {
        this._currentAmmo = Math.max(0, this._capAmmo(amount));
      }
    }

    // Add to the current or reserve ammo. A negative amount takes ammo away.
    addAmmoAmount(kind, amount) {
      if (kind === "reserve") {
        if (this._reserveAmmo === -1) return; // Infinite reserve, nothing to change
        this._reserveAmmo = Math.max(0, this._reserveAmmo + Math.trunc(amount));
        return;
      }
      
      const oldAmmo = this._currentAmmo;
      this._currentAmmo = Math.max(0, this._capAmmo(oldAmmo + amount));
      if (this._currentAmmo > oldAmmo) {
        this._trigger("OnAddAmmo");
      }
    }

    // Limit an amount to what the weapon can hold (-1 = infinite, so no limit)
    _capAmmo(amount) {
      return this._maxAmmo === -1 ? amount : Math.min(amount, this._maxAmmo);
    }

    // Compare the current, max or reserve ammo. Infinite ammo is more than any number.
    compareAmmo(which, comparison, value) {
      const kind = this.constructor.AMMO_KIND[which] ?? which;
      let amount;
      if (kind === "reserve") {
        amount = this._reserveAmmo === -1 ? Infinity : this._reserveAmmo;
      } else if (this._maxAmmo === -1) {
        amount = Infinity;
      } else {
        amount = kind === "max" ? this._maxAmmo : this._currentAmmo;
      }
      
      switch (comparison) {
        case 0: return amount === value;
        case 1: return amount !== value;
        case 2: return amount < value;
        case 3: return amount <= value;
        case 4: return amount > value;
        case 5: return amount >= value;
        default: return false;
      }
    }

    // Set fire mode
    setFireMode(mode) {
      if (mode !== this._fireMode) {
        this._isCharging = false;
        this._charge = 0;
      }
      this._fireMode = mode;
    }

    // Get fire mode as string
    getFireModeString() {
      return this.constructor.FIRE_MODE_TO_STRING[this._fireMode] || "single";
    }

    // Get reload progress (0-1)
    getReloadProgress() {
      if (!this._isReloading) return 0;
      if (this._reloadTime <= 0) return 1;
      
      if (this._reloadType === 4) return 1 - this.getHeat();
      
      // Per bullet: count the bullets loaded so far, plus the part of the next one
      if (this._reloadType === 1 && this._maxAmmo > 0) {
        const bulletTime = this._reloadTime / this._maxAmmo;
        const total = this._maxAmmo - this._reloadStartAmmo;
        if (total <= 0) return 1;
        const loaded = this._currentAmmo - this._reloadStartAmmo + 1 - this._reloadTimer / bulletTime;
        return Math.min(1, Math.max(0, loaded / total));
      }
      
      return 1 - (this._reloadTimer / this._reloadTime);
    }

    // Get fire cooldown progress (0-1)
    getFireCooldownProgress() {
      if (this._fireRate <= 0) return 1;
      if (this._fireMode === 4 && this._spinCooldown > 0) return 1 - this._fireCooldown / this._spinCooldown;
      return 1 - (this._fireCooldown / this._fireRate);
    }

    _release() {
      super._release();
    }

    _saveToJson() {
      return {
        currentAmmo: this._currentAmmo,
        maxAmmo: this._maxAmmo,
        fireRate: this._fireRate,
        fireMode: this._fireMode,
        burstCount: this._burstCount,
        burstDelay: this._burstDelay,
        reloadTime: this._reloadTime,
        autoReload: this._autoReload,
        reloadType: this._reloadType,
        isReloading: this._isReloading,
        reloadTimer: this._reloadTimer,
        reloadStartAmmo: this._reloadStartAmmo,
        reserveAmmo: this._reserveAmmo,
        passiveReloadAccumulator: this._passiveReloadAccumulator,
        chargeTime: this._chargeTime,
        bulletsPerShot: this._bulletsPerShot,
        spread: this._spread,
        charge: this._charge,
        isCharging: this._isCharging,
      };
    }

    _loadFromJson(o) {
      this._currentAmmo = o.currentAmmo;
      this._maxAmmo = o.maxAmmo;
      this._fireRate = o.fireRate;
      this._fireMode = o.fireMode;
      this._burstCount = o.burstCount;
      this._burstDelay = o.burstDelay;
      this._reloadTime = o.reloadTime;
      this._autoReload = o.autoReload;
      this._reloadType = o.reloadType ?? 0;
      this._isReloading = o.isReloading;
      this._reloadTimer = o.reloadTimer || 0;
      this._reloadStartAmmo = o.reloadStartAmmo ?? o.currentAmmo; // Not in saves from before 1.3
      this._reserveAmmo = o.reserveAmmo !== undefined ? o.reserveAmmo : -1;
      this._passiveReloadAccumulator = o.passiveReloadAccumulator || 0;
      // Not in saves from before 1.3, which keep the values of the Properties Bar
      this._chargeTime = o.chargeTime ?? this._chargeTime;
      this._bulletsPerShot = o.bulletsPerShot ?? this._bulletsPerShot;
      this._spread = o.spread ?? this._spread;
      this._charge = o.charge ?? 0;
      this._isCharging = o.isCharging ?? false;
    }

    _getDebuggerProperties() {
      return [{
        title: "$" + this.behaviorType.name,
        properties: [
          { name: "$currentAmmo", value: this._maxAmmo === -1 ? "Infinite" : this._currentAmmo, onedit: v => this._currentAmmo = v },
          { name: "$maxAmmo", value: this._maxAmmo === -1 ? "Infinite" : this._maxAmmo, onedit: v => this._maxAmmo = v },
          { name: "$fireMode", value: this.getFireModeString() },
          { name: "$reloadType", value: this.constructor.RELOAD_TYPE_TO_STRING[this._reloadType] },
          { name: "$isReloading", value: this._isReloading },
          { name: "$chargeProgress", value: this._charge },
          { name: "$heat", value: this.getHeat() },
          { name: "$reloadProgress", value: this.getReloadProgress() },
          { name: "$reserveAmmo", value: this._reserveAmmo === -1 ? "Infinite" : this._reserveAmmo, onedit: v => this._reserveAmmo = v },
        ]
      }];
    }
  };
}
