var promise = require('promise')

function name (){
    return new promise((resolve, reject) => {
        setTimeout(() => {
            resolve("sijeesh")
        },3000)      
    })
}

function num(){
    return new promise((resolve, reject) => {
        setTimeout(() => {
            resolve("234567904")
        },2000)
    })
}

//   call all functions in once

/*promise.all([name(),num()]).then((result) => {
    console.log(result)
})*/


async function getuser(){
    var nam = await name()
    console.log(nam)
}

getuser()