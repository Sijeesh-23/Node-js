
const express=require('express')
const path=require('path')


const app=express()


app.use(function(req,res,next){
    console.log("start")
    next()
})


app.get('/signup',function(req,res){
    res.sendFile(path.join(__dirname,"form.html"))
})

app.use(express.urlencoded({extended: true}))

app.post('/signup',function(req,res){
    console.log("form data recieved:",req.body)
    res.send("signup compleated")
})

app.get('/about',function (req,res) {
    res.send('about')
})

app.listen(7000,function (){
    console.log("server started...")
})