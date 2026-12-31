export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set reload type",
  displayText: "{my}: Set reload type to {0}",
  description: "Set how the weapon gets its ammo back.",
  params: [
    {
      id: "reloadType",
      name: "Reload type",
      desc: "The new reload type.",
      type: "combo",
      initialValue: "magazine",
      items: [
        { magazine: "Magazine" },
        { per_bullet: "Per bullet" },
        { speed_reload: "Speed reload (uses reserve ammo)" },
        { passive_reload: "Passive (refills over time)" },
        { overheat: "Overheat (heat instead of ammo)" },
      ],
    },
  ],
};

export const expose = true;

export default function (reloadType) {
  this._reloadType = reloadType;
}
