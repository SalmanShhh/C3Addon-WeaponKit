export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set reload time",
  displayText: "{my}: Set reload time to {0} seconds",
  description: "Set how long a reload takes, in seconds. For Passive it is the time for each bullet, for Overheat the time to cool down.",
  params: [
    {
      id: "time",
      name: "Seconds",
      desc: "How long a reload takes, in seconds.",
      type: "number",
      initialValue: "2",
    },
  ],
};

export const expose = true;

export default function (time) {
  const newReloadTime = Math.max(0, time);
  
  // If currently reloading, adjust the timer proportionally
  if (this._isReloading && this._reloadTime > 0) {
    const progress = 1 - (this._reloadTimer / this._reloadTime);
    this._reloadTime = newReloadTime;
    this._reloadTimer = this._reloadTime * (1 - progress);
  } else {
    this._reloadTime = newReloadTime;
  }
}
