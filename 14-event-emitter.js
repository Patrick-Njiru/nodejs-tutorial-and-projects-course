const EventEmitter = require("events"); // class

const customEmitter = new EventEmitter();

/* 1
 ! You can have as many functions as you want on a single event listener
 ! The methods are called in the order of their addition.
 */

// customEmitter.on("response", () => {
// 	console.log("Data received");
// });

// customEmitter.on("response", () => {
// 	console.log("Some other logic here");
// });

// customEmitter.emit("response"); // Data Received \n Some other logic here

/* 2  
! Order matters. In this setup, the event emitter will not return the value of the function added after
*/

// customEmitter.on("response", () => {
// 	console.log("Data received");
// });

// customEmitter.emit("response"); // "Data Received"

// customEmitter.on("response", () => {
//  	console.log("Some other logic here");
// });

/* //* We can pass arguments when emitting the event */

// customEmitter.on("response", (name, id) => {
// 	console.log(`Data received user ${name} with id ${id}`);
// });

// customEmitter.emit("response", "John", 34); // Data received user John with id 34
