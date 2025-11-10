// var Fs =require('Fs');

const fs = require("fs");
var data = fs.readFileSync('call.txt');
console.log(data );
console.log("progam ended");