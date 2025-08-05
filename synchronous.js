function longtask(millisec){
    var dt=new Date()
    while((new Date()-dt) <= millisec){

    }
}

console.log("started...")
longtask(2000)
console.log("end")

console.log("started...")
longtask(2000)
console.log("end")

console.log("started...")
longtask(2000)
console.log("end")