const fs = require("fs");
console.log("Start Reading...");
try {
  const data = fs.readFileSync("./data/entries/diary.txt", "utf-8");
  console.log(data);
} catch (err) {
  console.err(err.message);
}

console.log("Finished");
