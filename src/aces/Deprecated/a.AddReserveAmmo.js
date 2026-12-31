export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Add reserve ammo",
  displayText: "{my}: Add {0} to reserve ammo",
  description: "Deprecated. Use 'Add ammo' and choose Reserve ammo.",
  params: [
    {
      id: "amount",
      name: "Amount",
      desc: "Amount to add",
      type: "number",
      initialValue: "30",
    },
  ],
};

export const expose = true;

export default function (amount) {
  if (this._reserveAmmo === -1) return; // Infinite reserves, don't add
  this._reserveAmmo += Math.max(0, Math.floor(amount));
}
