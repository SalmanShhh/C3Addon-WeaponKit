export const config = {
  highlight: false,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On reload started",
  displayText: "{my} On reload started",
  description: "Triggered when a reload starts, when Passive starts refilling, or when Overheat gets too hot.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
