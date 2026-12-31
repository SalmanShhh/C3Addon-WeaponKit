export const config = {
  highlight: true,
  deprecated: false,
  returnType: "number",
  description: "The most ammo the weapon can hold. -1 means infinite.",
  params: [],
};

export const expose = true;

export default function () {
  return this._maxAmmo;
}
