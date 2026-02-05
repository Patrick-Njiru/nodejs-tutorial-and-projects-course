const { readFile } = require("fs");

// Create a promise
// One way to avoid callback hell

const getText = (path) =>
	new Promise((resolve, reject) => {
		readFile(path, "utf-8", (err, res) => {
			if (err) {
				reject(err);
				return;
			}
			resolve(res);
		});
	});

// Since this is a promise, you can use .then and .catch like you do with the fetch method
getText("./content/first.txt").then(console.log).catch(console.log);
