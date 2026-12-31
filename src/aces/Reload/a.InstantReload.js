export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Reload instantly",
  displayText: "{my}: Reload instantly",
  description: "Fill the weapon right away, without the reload time.",
  params: [],
};

export const expose = true;

export default function () {
  this._currentAmmo = this._maxAmmo;
  this._isReloading = false;
}
