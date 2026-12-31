export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On bullet loaded",
  displayText: "{my} On bullet loaded",
  description: "Triggered for each bullet that Per bullet or Passive reload puts in the weapon.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
