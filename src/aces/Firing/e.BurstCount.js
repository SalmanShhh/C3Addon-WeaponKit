export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "The number of shots in a burst.",
  params: [],
};

export const expose = true;

export default function () {
  return this._burstCount;
}
