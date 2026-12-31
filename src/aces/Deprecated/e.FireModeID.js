export const config = {
  highlight: false,
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Use the FireMode expression or the 'Is fire mode' condition.",
  params: [],
};

export const expose = true;

export default function () {
  return this._fireMode;
}
