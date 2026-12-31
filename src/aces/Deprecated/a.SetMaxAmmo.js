export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Set max ammo",
  displayText: "{my}: Set max ammo to {0}",
  description: "Deprecated. Use 'Set ammo' and choose Max ammo.",
  params: [
    {
      id: "maxAmmo",
      name: "Max Ammo",
      desc: "The maximum ammo capacity",
      type: "number",
      initialValue: "30",
    },
  ],
};

export const expose = true;

export default function (maxAmmo) {
  this._maxAmmo = Math.max(1, maxAmmo);
  this._currentAmmo = Math.min(this._currentAmmo, this._maxAmmo);
}
