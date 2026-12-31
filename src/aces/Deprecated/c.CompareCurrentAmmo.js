export const config = {
  highlight: false,
  deprecated: true,
  isTrigger: false,
  isInvertible: false,
  listName: "Compare current ammo",
  displayText: "{my} Current ammo {0} {1}",
  description: "Deprecated. Use 'Compare ammo' and choose Current ammo.",
  params: [
    {
      id: "comparison",
      name: "Comparison",
      desc: "How to compare",
      type: "cmp",
    },
    {
      id: "value",
      name: "Value",
      desc: "Value to compare to",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (cmp, value) {
  return this.compareAmmo("current", cmp, value);
}
