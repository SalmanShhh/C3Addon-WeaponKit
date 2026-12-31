export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "How ready the next shot is, from 0 (just fired) to 1 (ready).",
  params: [],
};

export const expose = true;

export default function () {
  return this.getFireCooldownProgress();
}
