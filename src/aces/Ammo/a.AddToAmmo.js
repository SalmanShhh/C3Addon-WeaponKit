export const config = {
  highlight: true,
  deprecated: false,
  isAsync: false,
  listName: "Add ammo",
  displayText: "{my}: Add {1} to {0}",
  description: "Add ammo to the weapon or to the spare ammo. Use a negative amount to take ammo away.",
  params: [
    {
      id: "which",
      name: "Ammo",
      desc: "Which ammo to add to.",
      type: "combo",
      initialValue: "current",
      items: [
        { current: "Current ammo" },
        { reserve: "Reserve ammo" },
      ],
    },
    {
      id: "amount",
      name: "Amount",
      desc: "How much to add. A negative amount takes ammo away.",
      type: "number",
      initialValue: "10",
    },
  ],
};

export const expose = true;

export default function (which, amount) {
  // This list has no Max ammo, so its second item is Reserve ammo.
  this.addAmmoAmount(which === 1 || which === "reserve" ? "reserve" : "current", amount);
}
