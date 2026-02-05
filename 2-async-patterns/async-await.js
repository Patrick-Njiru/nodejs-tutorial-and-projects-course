// Native Approach
const { readFile, writeFile } = require("fs").promises;

// None native approach
// const util = require("util");
// const readFilePromise = util.promisify(readFile);
// const writeFilePromise = util.promisify(writeFile);

const start = async () => {
	try {
		const first = await readFile("./content/first.txt", "utf-8");
		// const first = await readFilePromise("./content/first.txt", "utf-8");
		const second = await readFile("./content/second.txt", "utf-8");

		await writeFile(
			"./content/result-mind-grenade.txt",
			`This is awesome: ${first}, ${second}`,
		);

		// await writeFilePromise(
		// 	"./content/result-mind-grenade.txt",
		// 	`This is awesome: ${first}, ${second}`,
		// );

		// Flag options: append - 'a', write - 'w'
		const third = await readFile("./content/result-mind-grenade.txt", "utf-8", { flag: "a" });

		console.log(first);
		console.log(second);
		console.log(third);
	} catch (error) {
		console.log(error);
	}
};

start();
