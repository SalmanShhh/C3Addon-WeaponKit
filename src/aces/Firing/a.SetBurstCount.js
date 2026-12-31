export const config = {
  highlight: false,
  deprecated: false,
  isAsync: false,
  listName: "Set burst count",
  displayText: "{my}: Set burst count to {0}",
  description: "Set how many shots a burst fires.",
  params: [
    {
      id: "count",
      name: "Shots",
      desc: "How many shots a burst fires.",
      type: "number",
      initialValue: "3",
    },
  ],
};

export const expose = true;

export default function (count) {
  this._burstCount = Math.max(1, Math.floor(count));
}
