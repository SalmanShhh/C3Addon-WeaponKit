export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: false,
  isInvertible: true,
  listName: "Is reloading",
  displayText: "{my} Is reloading",
  description: "True while the weapon is reloading, or is too hot to fire. Passive does not count, because it can still fire.",
  params: [],
};

export const expose = true;

export default function () {
  return this._isReloading;
}
