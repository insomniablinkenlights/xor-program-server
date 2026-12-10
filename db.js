const fs = require("fs");
//Database structure:
//Messages(d) ->
//    toXXXXXX(d) ->
//        messageXX.json (f)
//        messages.csv ->
//            XX,unix timestamp of send
function loadUserDBMessages(userID){
	try{
		var k = fs.readdirSync("Messages/", {withFileTypes:true});
	}catch{
		return [];
	}
	for(let i in k){
		if(k[i].isDirectory()){
			if(k[i].name == "to"+userID){
				try{
				var k2 = fs.readdirSync("Messages/"+k[i].name+"/", {withFileTypes:true});
				var fin = [];
				for(let l in k2){
					if(k2[l].name != "messages.csv"){
						fin.push(fs.readFileSync("Messages/"+k[i].name+"/"+k2[l].name));
					}
				}
				}catch{return [];}
				return fin;
			}
		}
	}
	return [];
}
function writeUserDBMessage(userID, messageJSON){
	try{
		var k = fs.readdirSync("Messages/", {withFileTypes:true});
	}catch{
		return false;
	}
	var dirname = "";
	for(let i in k){
		if(k[i].isDirectory()){
			if(k[i].name == "to"+userID){
				dirname="Messages/"+k[i].name;
				break;
			}
		}
	}
	if(dirname == ""){
		return false; //The userID does not exist; we are sending messages into the void.
	}
	var nextm = 0;
	try{
		var m = fs.readFileSync(dirname+"/messages.csv").split("\n");
		nextm = m[m.length-1].split(",")[0]+1;
	}catch{
		nextm=math.floor(new Date().getTime() / 1000);
	}
	while(((k,dn)=>{try{fs.readFileSync(dn+"/message"+k+".json")}catch{return 0;}return 1;})(nextm,dirname))
		nextm++;
	mn=dirname+"/message"+nextm+".json";
	fs.writeFileSync(mn, messageJSON);
	fs.appendFileSync(dirname+"/messages.csv", nextm+","+math.floor(new Date().getTime() / 1000)+"\n");
	return true;
}
function doesUserExist(userID){
	try{
		var k = fs.readdirSync("Messages/", {withFileTypes:true});
	}catch{
		return false;
	}
	for(let i in k){
		if(k[i].isDirectory()){
			if(k[i].name == "to"+userID){
				return true;
			}
		}
	}
	return false;
}
module.exports = {loadUserDBMessages, writeUserDBMessage, doesUserExist};
