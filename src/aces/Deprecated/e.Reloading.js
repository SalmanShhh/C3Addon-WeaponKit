export const config = {
  highlight: false,
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Use the 'Is reloading' condition, or ReloadProgress.",
  params: [],
};

export const expose = true;

export default function () {
  return this._isReloading ? 1 : 0;
}
