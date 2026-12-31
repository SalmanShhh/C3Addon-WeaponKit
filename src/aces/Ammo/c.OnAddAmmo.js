export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On ammo added",
  displayText: "{my} On ammo added",
  description: "Triggered when 'Add ammo' puts ammo in the weapon.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
