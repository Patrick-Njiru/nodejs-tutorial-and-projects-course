const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {
	// const text = fs.readFileSync("./content/bigger-file.txt", "utf8"); // fetches the entire 1.9mb taking about 22seconds on slow 4g network.
	// res.end(text);

	const fileStream = fs.createReadStream("./content/bigger-file.txt", "utf8");

	fileStream.on("open", () => {
		fileStream.pipe(res); // write data in chunks
	});

	fileStream.on("error", (err) => {
		res.end(err);
	});
}).listen(5000);
