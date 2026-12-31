export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Add ammo",
  displayText: "{my}: Add {0} ammo",
  description: "Deprecated. Use the newer 'Add ammo' and choose Current ammo.",
  params: [
    {
      id: "amount",
      name: "Amount",
      desc: "Amount of ammo to add",
      type: "number",
      initialValue: "10",
    },
  ],
};

export const expose = true;

export default function (amount) {
  this.addAmmoAmount("current", amount);
}
