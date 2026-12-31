export const config = {
  highlight: true,
  deprecated: false,
  isAsync: false,
  listName: "Reload",
  displayText: "{my}: Reload",
  description: "Start reloading, unless the weapon is full or already reloading. An Overheat weapon cools down.",
  params: [],
};

export const expose = true;

export default function () {
  this.startReload();
}
