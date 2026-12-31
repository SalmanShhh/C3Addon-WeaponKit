export const config = {
  highlight: true,
  deprecated: false,
  isAsync: false,
  listName: "Fire",
  displayText: "{my}: Fire",
  description: "Fire the weapon, if it is ready. Use it in 'is down' to keep firing while a button is held, or in 'On clicked' to fire once per click.",
  params: [],
};

export const expose = true;

export default function () {
  this.fire();
}
