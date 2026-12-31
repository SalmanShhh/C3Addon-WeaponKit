export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Subtract ammo",
  displayText: "{my}: Subtract {0} ammo",
  description: "Deprecated. Use 'Add ammo' with a negative amount.",
  params: [
    {
      id: "amount",
      name: "Amount",
      desc: "Amount of ammo to subtract",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (amount) {
  this._currentAmmo = Math.max(0, this._currentAmmo - amount);
}
