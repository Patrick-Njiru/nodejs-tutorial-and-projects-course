const { createServer } = require("http");

// const server2 = createServer((req, res) => {
// 	res.end("Welcome");
// });

// Using Event Emitter API
const server = createServer();

// Emits request event
// Subscribe/respond to it / listen for it
server.on("request", (req, res) => {
	console.log("Welcome");
	res.end("Welcome");
});

server.listen(5000);
