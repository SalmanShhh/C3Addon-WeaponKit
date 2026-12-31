export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "How full the weapon is, from 0 (empty) to 1 (full). Multiply it by a bar's full width.",
  params: [],
};

export const expose = true;

export default function () {
  if (this._maxAmmo <= 0) return 0;
  return (this._currentAmmo / this._maxAmmo);
}
