export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set charge time",
  displayText: "{my}: Set charge time to {0} seconds",
  description: "Set how long Charge takes to fill, or how long Spin-up takes to reach full speed.",
  params: [
    {
      id: "time",
      name: "Seconds",
      desc: "The time to a full charge or full speed, in seconds.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (time) {
  this._chargeTime = Math.max(0, time);
}
