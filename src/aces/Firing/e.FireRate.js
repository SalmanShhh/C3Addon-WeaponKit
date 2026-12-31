export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "The time between shots, in seconds.",
  params: [],
};

export const expose = true;

export default function () {
  return this._fireRate;
}
