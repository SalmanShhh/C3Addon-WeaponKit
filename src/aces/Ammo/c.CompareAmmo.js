export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: false,
  isInvertible: false,
  listName: "Compare ammo",
  displayText: "{my} {0} {1} {2}",
  description: "Compare the ammo in the weapon, the most it can hold, or the spare ammo. Infinite ammo counts as more than any number.",
  params: [
    {
      id: "which",
      name: "Ammo",
      desc: "Which ammo to compare.",
      type: "combo",
      initialValue: "current",
      items: [
        { current: "Current ammo" },
        { max: "Max ammo" },
        { reserve: "Reserve ammo" },
      ],
    },
    {
      id: "comparison",
      name: "Comparison",
      desc: "How to compare.",
      type: "cmp",
    },
    {
      id: "value",
      name: "Value",
      desc: "The number to compare to.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (which, comparison, value) {
  return this.compareAmmo(which, comparison, value);
}
