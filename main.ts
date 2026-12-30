import fs from "fs";
const [name] = fs.readdirSync("/input");
fs.writeFileSync("/output/" + name.replace(".in", ".out"), fs.readFileSync("/input/" + name, "utf8").replace(/[a-z]/gi, (c) => c < "a" ? c.toLowerCase() : c.toUpperCase()));
