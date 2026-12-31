export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is fire mode",
  displayText: "{my} Fire mode is {0}",
  description: "True while the weapon uses the chosen fire mode.",
  params: [
    {
      id: "mode",
      name: "Fire mode",
      desc: "The fire mode to check for.",
      type: "combo",
      initialValue: "single",
      items: [
        { single: "Single shot" },
        { automatic: "Automatic" },
        { burst: "Burst" },
        { charge: "Charge" },
        { spin_up: "Spin-up" },
      ],
    },
  ],
};

export const expose = true;

export default function (mode) {
  return this._fireMode === mode;
}
