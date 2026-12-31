export const config = {
  highlight: true,
  deprecated: false,
  returnType: "number",
  description: "How hot an Overheat weapon is, from 0 (cold) to 1 (too hot). 0 for the other reload types.",
  params: [],
};

export const expose = true;

export default function () {
  return this.getHeat();
}
