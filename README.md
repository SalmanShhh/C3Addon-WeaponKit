<img src="./src/icon.svg" width="100" /><br>
# WeaponKit
<i>Add ammo, fire rate, fire modes and reloading to any weapon. Use Fire, then create your bullet in On fired. Has single shot, automatic, burst, charge and spin-up fire, shotgun spread, and five reload types: magazine, per bullet, speed reload, passive and overheat.</i> <br>
### Version 1.3.0.0

[<img src="https://placehold.co/200x50/4493f8/FFF?text=Download&font=montserrat" width="200"/>](https://github.com/SalmanShhh/C3Addon-WeaponKit/releases/download/salmanshh_weaponkit-1.3.0.0.c3addon/salmanshh_weaponkit-1.3.0.0.c3addon)
<br>
<sub> [See all releases](https://github.com/SalmanShhh/C3Addon-WeaponKit/releases) </sub> <br>

#### What's New in 1.3.0.0
**Added:**
- Fire modes: Charge (hold to charge, fires when released) and Spin-up (fires faster and faster)
- Reload type: Overheat (heat instead of ammo)
- Bullets per shot and Spread, for shotguns and random spread
- Reserve ammo property, so Speed reload needs no events to set up
- Expressions: ChargeProgress, SpreadAngle and Heat
- Example project with 12 layouts

**Changed:**
- Existing projects keep working. Replaced actions, conditions and expressions are only hidden from the lists
- Set ammo, Add ammo and Compare ammo replace 9 older actions and conditions
- Clearer names and descriptions, such as On fired and On reload finished
- New guide with 28 worked game use cases, scripting and save/load

**Fixed:**
- Set auto reload: Enabled turned auto reload off
- Compare current ammo caused an error and was never true
- Starting ammo 0 and Reload time 0 were ignored
- ReloadProgress started almost full for Per bullet
- Ammo added during a Per bullet reload could go above Max ammo

<sub>[View full changelog](#changelog)</sub>

---
<b><u>Author:</u></b> SalmanShh <br>
<sub>Made using [CAW](https://marketplace.visualstudio.com/items?itemName=skymen.caw) </sub><br>

## Table of Contents
- [Usage](#usage)
- [Examples Files](#examples-files)
- [Properties](#properties)
- [Actions](#actions)
- [Conditions](#conditions)
- [Expressions](#expressions)
---
## Usage
To build the addon, run the following commands:

```
npm i
npm run build
```

To run the dev server, run

```
npm i
npm run dev
```

## Examples Files
| Description | Download |
| --- | --- |
| WeaponKit Examples | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon-WeaponKit/raw/refs/heads/main/examples/WeaponKit%20Examples.c3p) |

---
## Properties
| Property Name | Description | Type |
| --- | --- | --- |
| Max ammo | The most ammo the weapon can hold. Use -1 for infinite ammo. | integer |
| Starting ammo | The ammo in the weapon when it is created. Usually the same as Max ammo. | integer |
| Fire rate | The time between shots, in seconds. Lower is faster. | float |
| Fire mode | Single shot: use Fire in 'On clicked', for one shot per click. Automatic: use Fire in 'button is down', to keep firing while it is held. Burst: each Fire shoots several times, and the whole burst uses 1 ammo. Charge and Spin-up: use Fire in 'button is down'. Charge fires when the button is released, Spin-up fires faster and faster. | combo |
| Burst count | How many shots a burst fires. Only used by the Burst fire mode. | integer |
| Burst delay | The time between the shots of a burst, in seconds. Only used by the Burst fire mode. | float |
| Reload time | How long a reload takes, in seconds. Per bullet: the time to fill an empty weapon. Passive: the time to refill each bullet. Overheat: the time to cool down completely. | float |
| Reload type | Magazine: fill the weapon at the end of the reload. Per bullet: load bullets one at a time. Speed reload: throw away the ammo that is left and take a full load from Reserve ammo. Passive: ammo comes back by itself. Overheat: Max ammo is the number of shots until it is too hot, and it cools down while it is not firing. | combo |
| Auto reload | Reload by itself when Fire is used while the weapon is empty. | check |
| Reserve ammo | The spare ammo at the start. Only used by Speed reload. Use -1 for infinite. | integer |
| Charge time | Charge: the time to a full charge, in seconds. Spin-up: the time to reach full speed. Only used by these fire modes. | float |
| Bullets per shot | How many times On fired triggers for each shot. Use more than 1 for a shotgun. The shot still uses 1 ammo. | integer |
| Spread | How wide the shot is, in degrees. Add the SpreadAngle expression to the angle of the bullet in On fired. With 1 bullet per shot, the angle is random. | float |


---
## Actions
| Action | Description | Params
| --- | --- | --- |
| Add ammo | Add ammo to the weapon or to the spare ammo. Use a negative amount to take ammo away. | Ammo             *(combo)* <br>Amount             *(number)* <br> |
| Set ammo | Set the ammo in the weapon, the most it can hold, or the spare ammo. | Ammo             *(combo)* <br>Amount             *(number)* <br> |
| Fire | Fire the weapon, if it is ready. Use it in 'is down' to keep firing while a button is held, or in 'On clicked' to fire once per click. |  |
| Reset fire cooldown | Let the weapon fire again right away, without waiting for the fire rate. |  |
| Set burst count | Set how many shots a burst fires. | Shots             *(number)* <br> |
| Set charge time | Set how long Charge takes to fill, or how long Spin-up takes to reach full speed. | Seconds             *(number)* <br> |
| Set fire mode | Set how the weapon fires: Single shot, Automatic, Burst, Charge or Spin-up. | Fire mode             *(combo)* <br> |
| Set fire rate | Set the time between shots, in seconds. Lower is faster. | Seconds             *(number)* <br> |
| Set bullets per shot | Set how many bullets a shot fires and how wide they spread. On fired triggers for each bullet. | Bullets             *(number)* <br>Spread             *(number)* <br> |
| Cancel reload | Stop reloading. Bullets that are already loaded stay in the weapon. |  |
| Reload instantly | Fill the weapon right away, without the reload time. |  |
| Reload | Start reloading, unless the weapon is full or already reloading. An Overheat weapon cools down. |  |
| Set auto reload | Set whether the weapon reloads by itself when it is fired while empty. | Auto reload             *(combo)* <br> |
| Set reload time | Set how long a reload takes, in seconds. For Passive it is the time for each bullet, for Overheat the time to cool down. | Seconds             *(number)* <br> |
| Set reload type | Set how the weapon gets its ammo back. | Reload type             *(combo)* <br> |


---
## Conditions
| Condition | Description | Params
| --- | --- | --- |
| Compare ammo | Compare the ammo in the weapon, the most it can hold, or the spare ammo. Infinite ammo counts as more than any number. | Ammo *(combo)* <br>Comparison *(cmp)* <br>Value *(number)* <br> |
| Is ammo full | True when the weapon has all the ammo it can hold. |  |
| On ammo added | Triggered when 'Add ammo' puts ammo in the weapon. |  |
| On out of ammo | Triggered when 'Fire' is used but the weapon is empty. Good for a dry click sound. |  |
| Can fire | True when the weapon is ready: it has ammo, is not reloading and the fire rate time has passed. |  |
| Is fire mode | True while the weapon uses the chosen fire mode. | Fire mode *(combo)* <br> |
| On fired | Triggered for every bullet, including each shot of a burst and each bullet of a shotgun. Create your bullet here. |  |
| Is reload type | True while the weapon uses the chosen reload type. | Reload type *(combo)* <br> |
| Is reloading | True while the weapon is reloading, or is too hot to fire. Passive does not count, because it can still fire. |  |
| On bullet loaded | Triggered for each bullet that Per bullet or Passive reload puts in the weapon. |  |
| On reload finished | Triggered when a reload is done, or when an Overheat weapon has cooled down. |  |
| On reload started | Triggered when a reload starts, when Passive starts refilling, or when Overheat gets too hot. |  |


---
## Expressions
| Expression | Description | Return Type | Params
| --- | --- | --- | --- |
| AmmoPercent | How full the weapon is, from 0 (empty) to 1 (full). Multiply it by a bar's full width. | number |  | 
| CurrentAmmo | The ammo in the weapon. | number |  | 
| MaxAmmo | The most ammo the weapon can hold. -1 means infinite. | number |  | 
| BurstCount | The number of shots in a burst. | number |  | 
| ChargeProgress | How far Charge or Spin-up is, from 0 to 1. Use it in On fired to make a charged shot stronger. | number |  | 
| FireCooldown | Seconds left until the weapon can fire again. | number |  | 
| FireCooldownProgress | How ready the next shot is, from 0 (just fired) to 1 (ready). | number |  | 
| FireMode | The fire mode: "single", "automatic", "burst", "charge" or "spin_up". | string |  | 
| FireRate | The time between shots, in seconds. | number |  | 
| SpreadAngle | In On fired: add this to the angle of the bullet. It is different for each bullet of the shot. | number |  | 
| Heat | How hot an Overheat weapon is, from 0 (cold) to 1 (too hot). 0 for the other reload types. | number |  | 
| ReloadProgress | How far the reload is, from 0 to 1. It is 0 while not reloading. Multiply it by a bar's full width. | number |  | 
| ReloadTime | How long a reload takes, in seconds. | number |  | 
| ReloadType | The reload type: "magazine", "per_bullet", "speed_reload", "passive_reload" or "overheat". | string |  | 
| ReserveAmmo | The spare ammo that Speed reload uses. -1 means infinite. | number |  | 


---
## Deprecated
These still work in projects that already use them. New events should use the replacement.

<details>
<summary>Show 21 deprecated actions, conditions and expressions</summary>

| Old name | Replacement |
| --- | --- |
| Add ammo | Use the newer 'Add ammo' and choose Current ammo. |
| Add reserve ammo | Use 'Add ammo' and choose Reserve ammo. |
| Reload bullets | Use 'Add ammo' and choose Current ammo. |
| Set current ammo | Use 'Set ammo' and choose Current ammo. |
| Set max ammo | Use 'Set ammo' and choose Max ammo. |
| Set reserve ammo | Use 'Set ammo' and choose Reserve ammo. |
| Subtract ammo | Use 'Add ammo' with a negative amount. |
| Compare current ammo | Use 'Compare ammo' and choose Current ammo. |
| Has ammo | Use 'Compare ammo' and check that Current ammo is greater than 0. |
| On partial reload start | Use 'On bullet loaded', which triggers at the same moment. |
| AutomaticFireModeID | Use the FireMode expression or the 'Is fire mode' condition. |
| BurstFireModeID | Use the FireMode expression or the 'Is fire mode' condition. |
| FireModeID | Use the FireMode expression or the 'Is fire mode' condition. |
| PerBulletReloadTime | Use ReloadTime. For Per bullet, divide it by MaxAmmo. |
| Reloading | Use the 'Is reloading' condition, or ReloadProgress. |
| ReloadTypeID | Use the ReloadType expression or the 'Is reload type' condition. |
| ReloadTypeIDMagazine | Use the ReloadType expression or the 'Is reload type' condition. |
| ReloadTypeIDPassive | Use the ReloadType expression or the 'Is reload type' condition. |
| ReloadTypeIDPerBullet | Use the ReloadType expression or the 'Is reload type' condition. |
| ReloadTypeIDSpeed | Use the ReloadType expression or the 'Is reload type' condition. |
| SingleFireModeID | Use the FireMode expression or the 'Is fire mode' condition. |

</details>

---
## Changelog

### Version 1.3.0.0

**Added:**
- Fire modes: Charge (hold to charge, fires when released) and Spin-up (fires faster and faster)
- Reload type: Overheat (heat instead of ammo)
- Bullets per shot and Spread, for shotguns and random spread
- Reserve ammo property, so Speed reload needs no events to set up
- Expressions: ChargeProgress, SpreadAngle and Heat
- Example project with 12 layouts

**Changed:**
- Existing projects keep working. Replaced actions, conditions and expressions are only hidden from the lists
- Set ammo, Add ammo and Compare ammo replace 9 older actions and conditions
- Clearer names and descriptions, such as On fired and On reload finished
- New guide with 28 worked game use cases, scripting and save/load

**Fixed:**
- Set auto reload: Enabled turned auto reload off
- Compare current ammo caused an error and was never true
- Starting ammo 0 and Reload time 0 were ignored
- ReloadProgress started almost full for Per bullet
- Ammo added during a Per bullet reload could go above Max ammo
---

### Version 1.2.0.0

**Added:**
Introduces 'Speed Reload' and 'Passive Reload' types to weapon reload logic, including reserve ammo management for speed reload and automatic ammo regeneration for passive reload. Updates configuration, actions, expressions, and localization to support new reload types and reserve ammo

**Changed:**
refines reload time calculations for per-bullet and passive reloads.

**Fixed:**
+ fixed compare reload type and Fire Mode fixed
+ On Reload Start triggers for Passive Reload
+ Set isInvertible to true for fire mode and reload type conditions in aces.js, allowing these conditions to be negated. Also, trigger OnEmpty and auto-reload when attempting to fire with no ammo in instance.js.
---

### Version 1.1.0.0

**Changed:**
removed Reload Type - Ammo Regeneration.

---

### Version 1.0.0.0

**Added:**
- Firing
Fire weapon with customizable fire rate
3 fire modes: Single Shot, Automatic, Burst Fire
Fire cooldown system prevents rapid firing
OnFire trigger for spawning projectiles/effects

- Ammo System
Max ammo capacity
Current ammo tracking
Add/subtract/set ammo via actions
OnEmpty trigger when out of ammo

Save/Load Support:

- Reload System
3 reload types:
Magazine: Reload all at once (traditional)
Per-Bullet: Load bullets one at a time (shotgun-style)
Ammo Regeneration: Automatic regeneration over time
Auto-reload option when empty
Manual reload action
OnReloadStart, OnReloadComplete, OnPartialReload triggers
Reload progress tracking (0-100%)

---

### Version 0.0.0.0

**Added:**
Initial release.

---
