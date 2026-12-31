export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set bullets per shot",
  displayText: "{my}: Set bullets per shot to {0} with a spread of {1} degrees",
  description: "Set how many bullets a shot fires and how wide they spread. On fired triggers for each bullet.",
  params: [
    {
      id: "bullets",
      name: "Bullets",
      desc: "How many bullets a shot fires.",
      type: "number",
      initialValue: "5",
    },
    {
      id: "spread",
      name: "Spread",
      desc: "How wide the shot is, in degrees. Use the SpreadAngle expression in On fired.",
      type: "number",
      initialValue: "30",
    },
  ],
};

export const expose = true;

export default function (bullets, spread) {
  this._bulletsPerShot = Math.max(1, Math.floor(bullets));
  this._spread = Math.max(0, spread);
}
