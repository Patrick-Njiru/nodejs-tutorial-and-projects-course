const { createServer } = require("http");

/*
 * If a user visits the about page and the following user visits any other page,
 * they will not be able to access the response until the blocking code (for loop) is done executing
 * This pattern should be avoided
 */

const server = createServer((req, res) => {
	if (req.url === "/") {
		res.end("Home Page");
	} else if (req.url === "/about") {
		//! BLOCKING CODE !!!
		for (let i = 0; i < 1000; i++) {
			for (let j = 0; j < 1000; j++) console.log(i, j);
		}

		res.end("About Page");
	} else {
		res.end("404 Page");
	}
});

server.listen(5000, () => {
	console.log("Listening on Port 5000...");
});
