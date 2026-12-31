import {
  ADDON_CATEGORY,
  ADDON_TYPE,
  PLUGIN_TYPE,
  PROPERTY_TYPE,
} from "./template/enums.js";
import _version from "./version.js";
export const addonType = ADDON_TYPE.BEHAVIOR;
export const type = PLUGIN_TYPE.OBJECT;
export const id = "salmanshh_weaponkit";
export const name = "WeaponKit";
export const version = _version;
export const minConstructVersion = undefined;
export const author = "SalmanShh";
export const website = "https://www.construct.net";
export const documentation = "https://www.construct.net";
export const description = "Add ammo, fire rate, fire modes and reloading to any weapon. Use Fire, then create your bullet in On fired. Has single shot, automatic, burst, charge and spin-up fire, shotgun spread, and five reload types: magazine, per bullet, speed reload, passive and overheat.";
export const category = ADDON_CATEGORY.OTHER;

export const hasDomside = false;
export const files = {
  extensionScript: {
    enabled: false, // set to false to disable the extension script
    watch: true, // set to true to enable live reload on changes during development
    targets: ["x86", "x64"],
    // you don't need to change this, the build step will rename the dll for you. Only change this if you change the name of the dll exported by Visual Studio
    name: "MyExtension",
  },
  fileDependencies: [],
  remoteFileDependencies: [
    // {
    //   src: "https://example.com/api.js", // Must use https:// or same-protocol // URLs. http:// is not allowed.
    //   type: "" // Optional: "" or "module". Empty string or omit for classic script.
    // }
  ],
  cordovaPluginReferences: [],
  cordovaResourceFiles: [],
};

// categories that are not filled will use the folder name
export const aceCategories = {
  Firing: "Firing",
  Ammo: "Ammo",
  Reload: "Reload",
  Deprecated: "Deprecated",
};

export const info = {
  // icon: "icon.svg",
  // PLUGIN world only
  // defaultImageUrl: "default-image.png",
  Set: {
    // COMMON to all
    CanBeBundled: true,
    IsDeprecated: false,
    GooglePlayServicesEnabled: false,

    // BEHAVIOR only
    IsOnlyOneAllowed: false,

    // PLUGIN world only
    IsResizable: false,
    IsRotatable: false,
    Is3D: false,
    HasImage: false,
    IsTiled: false,
    SupportsZElevation: false,
    SupportsColor: false,
    SupportsEffects: false,
    MustPreDraw: false,

    // PLUGIN object only
    IsSingleGlobal: false,
  },
  // PLUGIN only
  AddCommonACEs: {
    Position: false,
    SceneGraph: false,
    Size: false,
    Angle: false,
    Appearance: false,
    ZOrder: false,
  },
};

export const properties = [
  // Ammo Settings 
  // property [0]: max ammo, [1]: starting ammo, [2]: fire rate, [3]: fire mode
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "max_ammo",
    options: {
      initialValue: 30,
      minValue: -1,
    },
    name: "Max ammo",
    desc: "The most ammo the weapon can hold. Use -1 for infinite ammo.",
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "starting_ammo",
    options: {
      initialValue: 30,
      minValue: 0,
    },
    name: "Starting ammo",
    desc: "The ammo in the weapon when it is created. Usually the same as Max ammo.",
  },
  // Fire Settings
  // property [2]: fire rate, [3]: fire mode, [4]: burst count, [5]: burst delay
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "fire_rate",
    options: {
      initialValue: 0.1,
      minValue: 0.01,
    },
    name: "Fire rate",
    desc: "The time between shots, in seconds. Lower is faster.",
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "fire_mode",
    options: {
      initialValue: "single",
      items: [
        { single: "Single shot" },
        { automatic: "Automatic" },
        { burst: "Burst" },
        { charge: "Charge" },
        { spin_up: "Spin-up" },
      ],
    },
    name: "Fire mode",
    desc: "Single shot: use Fire in 'On clicked', for one shot per click. Automatic: use Fire in 'button is down', to keep firing while it is held. Burst: each Fire shoots several times, and the whole burst uses 1 ammo. Charge and Spin-up: use Fire in 'button is down'. Charge fires when the button is released, Spin-up fires faster and faster.",
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "burst_count",
    options: {
      initialValue: 3,
      minValue: 2,
    },
    name: "Burst count",
    desc: "How many shots a burst fires. Only used by the Burst fire mode.",
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "burst_delay",
    options: {
      initialValue: 0.05,
      minValue: 0.01,
    },
    name: "Burst delay",
    desc: "The time between the shots of a burst, in seconds. Only used by the Burst fire mode.",
  },
  // Reload Settings
  // property [6]: reload time, [7]: auto reload, [8]: reload type, [9]: regen delay
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "reload_time",
    options: {
      initialValue: 2.0,
      minValue: 0,
    },
    name: "Reload time",
    desc: "How long a reload takes, in seconds. Per bullet: the time to fill an empty weapon. Passive: the time to refill each bullet. Overheat: the time to cool down completely.",
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "reload_type",
    options: {
      initialValue: "magazine",
      items: [
        { magazine: "Magazine" },
        { per_bullet: "Per bullet" },
        { speed_reload: "Speed reload (uses reserve ammo)" },
        { passive_reload: "Passive (refills over time)" },
        { overheat: "Overheat (heat instead of ammo)" },
      ],
    },
    name: "Reload type",
    desc: "Magazine: fill the weapon at the end of the reload. Per bullet: load bullets one at a time. Speed reload: throw away the ammo that is left and take a full load from Reserve ammo. Passive: ammo comes back by itself. Overheat: Max ammo is the number of shots until it is too hot, and it cools down while it is not firing.",
  },
  {
    type: PROPERTY_TYPE.CHECK,
    id: "auto_reload",
    options: {
      initialValue: true,
    },
    name: "Auto reload",
    desc: "Reload by itself when Fire is used while the weapon is empty.",
  },
  // property [9]: reserve ammo (new in 1.3, so older projects get -1 = infinite, as before)
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "reserve_ammo",
    options: {
      initialValue: -1,
      minValue: -1,
    },
    name: "Reserve ammo",
    desc: "The spare ammo at the start. Only used by Speed reload. Use -1 for infinite.",
  },
  // property [10]: charge time, [11]: bullets per shot, [12]: spread
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "charge_time",
    options: {
      initialValue: 1,
      minValue: 0,
    },
    name: "Charge time",
    desc: "Charge: the time to a full charge, in seconds. Spin-up: the time to reach full speed. Only used by these fire modes.",
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "bullets_per_shot",
    options: {
      initialValue: 1,
      minValue: 1,
    },
    name: "Bullets per shot",
    desc: "How many times On fired triggers for each shot. Use more than 1 for a shotgun. The shot still uses 1 ammo.",
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "spread",
    options: {
      initialValue: 0,
      minValue: 0,
      maxValue: 360,
    },
    name: "Spread",
    desc: "How wide the shot is, in degrees. Add the SpreadAngle expression to the angle of the bullet in On fired. With 1 bullet per shot, the angle is random.",
  },
];
