export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set auto reload",
  displayText: "{my}: Set auto reload to {0}",
  description: "Set whether the weapon reloads by itself when it is fired while empty.",
  params: [
    {
      id: "enabled",
      name: "Auto reload",
      desc: "Whether the weapon reloads by itself when empty.",
      type: "combo",
      initialValue: "enabled",
      items: [
        { enabled: "Enabled" },
        { disabled: "Disabled" },
      ],
    },
  ],
};

export const expose = true;

export default function (enabled) {
  // Construct passes the index of the chosen item (0 = Enabled). Scripts can pass its name.
  this._autoReload = enabled === 0 || enabled === "enabled";
}
