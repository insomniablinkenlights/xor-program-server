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
					if(k2[l].name != messages.csv){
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
	var 
		
}
module.exports = {loadUserDBMessages};
