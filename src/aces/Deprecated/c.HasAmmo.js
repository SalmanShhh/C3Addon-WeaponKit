export const config = {
  highlight: false,
  deprecated: true,
  isTrigger: false,
  isInvertible: true,
  listName: "Has ammo",
  displayText: "{my} Has ammo",
  description: "Deprecated. Use 'Compare ammo' and check that Current ammo is greater than 0.",
  params: [],
};

export const expose = true;

export default function () {
  return this._currentAmmo > 0;
}
