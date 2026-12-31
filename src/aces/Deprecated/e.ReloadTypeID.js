export const config = {
  highlight: false,
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Use the ReloadType expression or the 'Is reload type' condition.",
  params: [],
};

export const expose = true;

export default function () {
  return this._reloadType;
}
