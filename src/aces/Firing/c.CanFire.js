export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Can fire",
  displayText: "{my} Can fire",
  description: "True when the weapon is ready: it has ammo, is not reloading and the fire rate time has passed.",
  params: [],
};

export const expose = true;

export default function () {
  return this.canFire();
}
