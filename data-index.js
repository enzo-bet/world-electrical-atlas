// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  connector: { n: "Plugs, sockets and connectors", count: 258, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] },
  cable: { n: "Wires and cables", count: 89, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] },
  switch: { n: "Switches and circuit breakers", count: 96, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] },
  lamp: { n: "Lamps and lighting", count: 135, min: 3, person: 0, f: ["Invented by", "Made from", "Used for"] },
  motor: { n: "Electric motors", count: 52, min: 2, person: 0, f: ["Invented by", "Made from", "Used for"] }
};
