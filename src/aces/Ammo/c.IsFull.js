export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is ammo full",
  displayText: "{my} Is ammo full",
  description: "True when the weapon has all the ammo it can hold.",
  params: [],
};

export const expose = true;

export default function () {
  return this._currentAmmo >= this._maxAmmo;
}
