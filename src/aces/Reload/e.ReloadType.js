export const config = {
  highlight: false,
  deprecated: false,
  returnType: "string",
  description: "The reload type: \"magazine\", \"per_bullet\", \"speed_reload\", \"passive_reload\" or \"overheat\".",
  params: [],
};

export const expose = true;

export default function () {
  return this.constructor.RELOAD_TYPE_TO_STRING[this._reloadType] || "magazine";
}
