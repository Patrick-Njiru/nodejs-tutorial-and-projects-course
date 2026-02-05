const { createServer } = require("http");

const server = createServer((req, res) => {
	console.log("request event");
	res.end("Hello World!");
});

server.listen(5000, () => {
	console.log("server listening on port: 5000...");
});
