export const config = {
  highlight: false,
  deprecated: true,
  returnType: "number",
  description: "Deprecated. Use ReloadTime. For Per bullet, divide it by MaxAmmo.",
  params: [],
};

export const expose = true;

export default function () {
  if (this._reloadType === 1 && this._maxAmmo > 0) { // 1 = per_bullet
    return this._reloadTime / this._maxAmmo;
  } else if (this._reloadType === 3) { // 3 = passive_reload
    return this._reloadTime;
  } else {
    return this._reloadTime;
  }
}
