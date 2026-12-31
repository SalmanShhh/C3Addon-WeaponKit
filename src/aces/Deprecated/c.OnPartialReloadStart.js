export const config = {
  highlight: false,
  deprecated: true,
  isTrigger: true,
  isInvertible: false,
  listName: "On partial reload start",
  displayText: "{my} On partial reload start",
  description: "Deprecated. Use 'On bullet loaded', which triggers at the same moment.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
