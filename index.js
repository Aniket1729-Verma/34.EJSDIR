const path = require("path");
const express = require("express");
const app = express();

const port = 8080;

app.use(express.static(path.join(__dirname,"public/js")));
app.use(express.static(path.join(__dirname,"public/css")));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.get("/",(req,res) => {
    res.render("home.ejs");
});

app.get("/ig/:username" , (req , res) => {
    let {username} = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    if(data){
        res.render("instagram.ejs",{data});
    }else{
        res.render("error.ejs");
    }
});


// app.get("/rolldice",(req,res) => {
//     let diceVal = Math.floor(Math.random() * 6) + 1;
//     res.render("rolldice.ejs",{num: diceVal});
// });

app.get("/rolldice", (req, res) => {
    // 1. Calculate the value on the server
    let diceVal = Math.floor(Math.random() * 6) + 1; 
    
    // 2. Pass it to the EJS template inside an object
    res.render("rolldice.ejs", { diceVal }); 
});


app.listen(port,() => {
    console.log(`Listening on port ${port}`);
});