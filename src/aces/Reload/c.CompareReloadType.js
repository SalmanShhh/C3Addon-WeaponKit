export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is reload type",
  displayText: "{my} Reload type is {0}",
  description: "True while the weapon uses the chosen reload type.",
  params: [
    {
      id: "reloadType",
      name: "Reload type",
      desc: "The reload type to check for.",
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
  return this._reloadType === reloadType;
}
