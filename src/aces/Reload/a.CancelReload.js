export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Cancel reload",
  displayText: "{my}: Cancel reload",
  description: "Stop reloading. Bullets that are already loaded stay in the weapon.",
  params: [],
};

export const expose = true;

export default function () {
  this.cancelReload();
}
