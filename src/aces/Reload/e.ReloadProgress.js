export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "How far the reload is, from 0 to 1. It is 0 while not reloading. Multiply it by a bar's full width.",
  params: [],
};

export const expose = true;

export default function () {
  return this.getReloadProgress();
}
