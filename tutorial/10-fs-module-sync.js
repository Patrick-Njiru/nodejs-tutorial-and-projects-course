const { readFileSync, writeFileSync } = require("fs");
const { join } = require("path");

console.log("start");

const first = readFileSync(join(__dirname, "./content/first.txt"), "utf-8");
const second = readFileSync(join(__dirname, "./content/second.txt"), "utf8");

console.log(first, second);

writeFileSync(join(__dirname, "./content/write-sync.txt"), "Hell World!");

// Appending content to an existing module

writeFileSync(join(__dirname, "./content/write-sync.txt"), "\nI am the appended text", {
	flag: "a",
});

console.log("Done with this task");
console.log("Starting the next one");
