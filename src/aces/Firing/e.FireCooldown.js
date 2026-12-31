export const config = {
  highlight: false,
  deprecated: false,
  returnType: "number",
  description: "Seconds left until the weapon can fire again.",
  params: [],
};

export const expose = true;

export default function () {
  return this._fireCooldown;
}
