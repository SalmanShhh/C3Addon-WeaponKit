export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "How long a reload takes, in seconds.",
  params: [],
};

export const expose = true;

export default function () {
  return this._reloadTime;
}
