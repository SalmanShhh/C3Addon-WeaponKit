export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Set reserve ammo",
  displayText: "{my}: Set reserve ammo to {0}",
  description: "Deprecated. Use 'Set ammo' and choose Reserve ammo.",
  params: [
    {
      id: "amount",
      name: "Amount",
      desc: "Reserve ammo amount (-1 for infinite)",
      type: "number",
      initialValue: "90",
    },
  ],
};

export const expose = true;

export default function (amount) {
  this.setAmmoAmount("reserve", amount);
}
