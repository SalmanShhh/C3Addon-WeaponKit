export const config = {
  highlight: true,
  deprecated: false,
  isTrigger: true,
  isInvertible: false,
  listName: "On fired",
  displayText: "{my} On fired",
  description: "Triggered for every bullet, including each shot of a burst and each bullet of a shotgun. Create your bullet here.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
