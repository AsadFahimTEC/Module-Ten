const fs = require("fs");
fs.writeFileSync("./output/temp.txt", "this is a temp file");
console.log("temp file created");

if (fs.existsSync("./output/temp.txt")) {
  console.log("file exits!!!");

  fs.unlinkSync("./output/temp.txt");
  console.log("file deleted");
}

try {
  fs.unlinkSync("./output/temp.txt");
} catch (error) {
  console.log("ERROR:", error.message);
}

fs.writeFile("./output/temp.txt", "Another temp file", (err) => {
  if (err) return console.err(err.message);
  console.log("Another temp file created");

  fs.unlinkSync("./output/temp.txt", (err) => {
    if (err) {
      console.error("Error :", err.message);
    } else {
      console.log("Temp2 deleted");
    }
  });
});
