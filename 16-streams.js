const { createReadStream } = require("fs");

const stream = createReadStream("./content/big-file.txt", {
	highWaterMark: 90000,
	encoding: "UTF8",
});

/*
 * Data will be read in chunks,
 * Default chunk - 64kb
 * highWaterMark - control size in kb
 * encoding - the content format you want to receive
 * const stream = createReadSteam("./content/big-file.txt", { highWaterMark: 90000 }) // default chunk will be of size 90kb
 * const stream = createReadSteam("./content/big-file.txt", { encoding: "utf-8" }) // default chunk will be of size 90kb
 */

stream.on("data", (res) => {
	console.log(res);
});

stream.on("error", (err) => {
	console.log(err);
});
