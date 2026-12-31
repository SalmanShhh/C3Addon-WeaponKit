export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set fire mode",
  displayText: "{my}: Set fire mode to {0}",
  description: "Set how the weapon fires: Single shot, Automatic, Burst, Charge or Spin-up.",
  params: [
    {
      id: "mode",
      name: "Fire mode",
      desc: "The new fire mode.",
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
  // Automatically passes the index (0, 1, 2, 3) of the selected combo item to the function, we use that to know which mode to set.
  this.setFireMode(mode);
}
