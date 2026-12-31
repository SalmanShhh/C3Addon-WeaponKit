export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On out of ammo",
  displayText: "{my} On out of ammo",
  description: "Triggered when 'Fire' is used but the weapon is empty. Good for a dry click sound.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
