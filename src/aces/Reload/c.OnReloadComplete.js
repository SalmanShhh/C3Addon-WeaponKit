export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On reload finished",
  displayText: "{my} On reload finished",
  description: "Triggered when a reload is done, or when an Overheat weapon has cooled down.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
