const { writeFileSync } = require("fs");

for (let i = 0; i < 10000; i++) {
	writeFileSync("./content/big-file.txt", `${i}: Hello world \n`, { flag: "a" });
}

// Bigger file to http streams - 17
for (let i = 0; i < 100000; i++) {
	writeFileSync("./content/bigger-file.txt", ` Hello world ${i}\n`, { flag: "a" });
}
