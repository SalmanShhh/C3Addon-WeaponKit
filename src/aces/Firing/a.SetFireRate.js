export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set fire rate",
  displayText: "{my}: Set fire rate to {0} seconds",
  description: "Set the time between shots, in seconds. Lower is faster.",
  params: [
    {
      id: "rate",
      name: "Seconds",
      desc: "The time between shots, in seconds.",
      type: "number",
      initialValue: "0.1",
    },
  ],
};

export const expose = true;

export default function (rate) {
  this._fireRate = rate;
}
