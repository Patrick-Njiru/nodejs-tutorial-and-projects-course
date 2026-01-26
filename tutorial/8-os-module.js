const os = require("os");

// Info about current user
const user = os.userInfo();

console.log(user);

// Method returns system uptime in days
console.log(`The sytem uptime is ${Math.floor(os.uptime() / 86400)} days`);

const currentOs = {
	name: os.type(),
	release: os.release(),
	totalMem: os.totalmem(),
	freeMem: os.freemem(),
};

console.log(currentOs);
