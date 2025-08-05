var r = require('readline-sync')

var a = parseFloat(r.question("enter first number: ")) 
var b = parseFloat(r.question("enter second number: ")) 
var c = parseFloat(r.question("enter third number: ")) 


if (a>b & a>c){
    var d = a
}else if(b>a & b>c){
    d = b
}else{
    d = c
}
console.log("largest number is: "+d)


