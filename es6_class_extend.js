class sample{
    samplehello(){
        console.log("this is sample hello")
    }
}


class person extends sample{
    constructor(num1=2,num2){
        super()
        this.num1=num1
        this.num2=num2
        let a= num1+num2
        this.a=a
    }
    func(){
        console.log(this.a)
    }
}

var b=new person(undefined,5)
b.func()
b.samplehello()

