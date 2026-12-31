export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Set current ammo",
  displayText: "{my}: Set current ammo to {0}",
  description: "Deprecated. Use 'Set ammo' and choose Current ammo.",
  params: [
    {
      id: "ammo",
      name: "Ammo",
      desc: "The ammo count to set",
      type: "number",
      initialValue: "30",
    },
  ],
};

export const expose = true;

export default function (ammoCount) {
  this.setAmmoAmount("current", ammoCount);
}
