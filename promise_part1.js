/*function add(num1,num2,callback){
    var err=false
    if(num1===0){
        err=true
    }
    callback(num1+num2,err)
}

function mul(num1,num2,callback){
    callback(num1*num2)
}

function div(num1,num2,callback){
    callback(num1/num2)
}



add(10,20,(sum,err) => {
    if(err){
        console.log("number one is zero")
    }else{
        console.log(sum)
       
        mul(sum,sum,(mult) => {
            console.log(mult);
            
            div(mult,10,(result) => {
            console.log(result);
        })
        })
        
    }
    
})*/


var promise = require('promise')

function add(num1,num2){
    return new promise((resolve,reject) => {
        if(num1===0){
            reject("first number is zero")
        }
        resolve(num1+num2)
    })
}

function multipy(num1,num2){
    return new promise((resolve,reject) => {
        resolve(num1*num2)
    })
}

function div (num1,num2){
    return new promise((resolve,reject) => {
        resolve(num1/num2)
    })
}

add(10,20).then((sum) => {
    console.log(sum)
    return multipy(sum,sum)
}).then((product) => {
    console.log(product)
    return div(product,10)
}).then((result) => {
    console.log(result)
}).
catch((err) => {
    console.log(err)
})