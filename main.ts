import fs from"fs";
const[n]=fs.readdirSync("/input");
fs.writeFileSync("/output/"+n.replace(".in",".out"),fs.readFileSync("/input/"+n,"utf8").replace(/[a-z]/gi,c=>c<"a"?c.toLowerCase():c.toUpperCase()));
