var r = require('readline-sync')
var num = r.question("enter the limit: ")

for(i=1;i<=num;i++){
    if(i%2==0){
        console.log(i)    }
}