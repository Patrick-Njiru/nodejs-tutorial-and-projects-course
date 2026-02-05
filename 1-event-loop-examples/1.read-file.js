const { readFile } = require("fs"); // async version

console.log("Started a first task");

//* CHECK FILE PATH!!!

readFile("./content/first.txt", "utf8", (err, res) => {
	if (err) {
		console.error(error);
		return;
	}

	console.info(res);
	console.log("Completed first task");
});

console.log("Starting second task");

/** Results
  Started a first task
  Starting second task
  Hello this is the first text file
  Completed first task
 */
