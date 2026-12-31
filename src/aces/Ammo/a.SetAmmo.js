export const config = {
  highlight: true,
  deprecated: false,
  isAsync: false,
  listName: "Set ammo",
  displayText: "{my}: Set {0} to {1}",
  description: "Set the ammo in the weapon, the most it can hold, or the spare ammo.",
  params: [
    {
      id: "which",
      name: "Ammo",
      desc: "Which ammo to set.",
      type: "combo",
      initialValue: "current",
      items: [
        { current: "Current ammo" },
        { max: "Max ammo" },
        { reserve: "Reserve ammo" },
      ],
    },
    {
      id: "amount",
      name: "Amount",
      desc: "The new amount. Use -1 for infinite Max ammo or Reserve ammo.",
      type: "number",
      initialValue: "30",
    },
  ],
};

export const expose = true;

export default function (which, amount) {
  this.setAmmoAmount(which, amount);
}
