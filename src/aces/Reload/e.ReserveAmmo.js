export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "The spare ammo that Speed reload uses. -1 means infinite.",
  params: [],
};

export const expose = true;

export default function () {
  return this._reserveAmmo;
}
