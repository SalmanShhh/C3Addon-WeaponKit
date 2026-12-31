export const config = {
  highlight: true,
  deprecated: false,
  returnType: "number",
  description: "The ammo in the weapon.",
  params: [],
};

export const expose = true;

export default function () {
  return this._currentAmmo;
}
