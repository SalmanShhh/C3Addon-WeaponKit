export const config = {
  highlight: false,
  deprecated: true,
  isAsync: false,
  listName: "Reload bullets",
  displayText: "{my}: Reload {0} bullet(s)",
  description: "Deprecated. Use 'Add ammo' and choose Current ammo.",
  params: [
    {
      id: "count",
      name: "Count",
      desc: "Number of bullets to reload",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (count) {
  const bulletsToAdd = Math.max(1, Math.floor(count));
  const oldAmmo = this._currentAmmo;
  
  this._currentAmmo = Math.min(this._currentAmmo + bulletsToAdd, this._maxAmmo);
  
  if (this._currentAmmo > oldAmmo) {
    this._trigger("OnPartialReload");
    
    if (this._currentAmmo >= this._maxAmmo) {
      this._trigger("OnReloadComplete");
    }
  }
}
