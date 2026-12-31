export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Reset fire cooldown",
  displayText: "{my}: Reset fire cooldown",
  description: "Let the weapon fire again right away, without waiting for the fire rate.",
  params: [],
};

export const expose = true;

export default function () {
  this._fireCooldown = 0;
}
