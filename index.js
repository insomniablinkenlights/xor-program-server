const https = require("https");
const fs = require("fs");
const db = require("./db.js");
const options = {key: fs.readFileSync('privatekey.pem'), cert: fs.readFileSync('certificate.pem')};

db.loadUserDBMessages("67");

const server = https.createServer(options, (request, response) =>
{
	response.writeHead(200); //http status
	response.end("h.\n"); //.end(data)
});
server.listen((8080), () => 
{
	console.log("started");
});
