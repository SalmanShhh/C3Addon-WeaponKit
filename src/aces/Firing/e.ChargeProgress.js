export const config = {
  highlight: true,
  deprecated: false,
  returnType: "number",
  description: "How far Charge or Spin-up is, from 0 to 1. Use it in On fired to make a charged shot stronger.",
  params: [],
};

export const expose = true;

export default function () {
  return this._charge;
}
