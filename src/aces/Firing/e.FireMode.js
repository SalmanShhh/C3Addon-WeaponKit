export const config = {
  highlight: false,
  deprecated: false,
  returnType: "string",
  description: "The fire mode: \"single\", \"automatic\", \"burst\", \"charge\" or \"spin_up\".",
  params: [],
};

export const expose = true;

export default function () {
  return this.getFireModeString();
}
