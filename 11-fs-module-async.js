const { readFile, writeFile } = require("fs");
const { join } = require("path");

console.log("start");

// Callback hell - Alternatives are using promises/async-await
readFile(join(__dirname, "./content/first.txt"), "utf-8", (err, res) => {
	console.log(err ? err : res);
	const first = res;

	readFile(join(__dirname, "./content/second.txt"), "utf-8", (err, res) => {
		console.log(err ? err : res);
		const second = res;
		writeFile(
			join(__dirname, "./content/result-async.txt"),
			`Here is the result: ${first}, ${second}`,
			(err, res) => {
				if (err) {
					console.log(err);
					return;
				}
				console.log("Done with this task");
			},
		);
	});
});

console.log("Starting the next one");
