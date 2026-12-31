export const config = {
  highlight: true,
  deprecated: false,
  returnType: "number",
  description: "In On fired: add this to the angle of the bullet. It is different for each bullet of the shot.",
  params: [],
};

export const expose = true;

export default function () {
  return this._spreadAngle;
}
