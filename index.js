
const { faker } = require('@faker-js/faker');  // genrate random fake data 
const express=require("express");
const app=express();
const port =8080;
const ejs=require("ejs");
const renid=require("uuid");
const path=require("path");
const  mysql = require('mysql2');
require("dotenv").config();
const methodOverride=require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));


app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views"));


const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
});

  let  getRandomUser=()=> {
  return [
      faker.string.uuid(),
      faker.internet.username(),
      faker.internet.email(), 
      faker.internet.password(),
  ];
}

let q="INSERT INTO user  (id,username,email,password) VALUES ?";
let data=[];
for(let i=0; i<10; i++){
  data.push(getRandomUser());
}


// this is home route 
 app.get("/",(req,res)=>{
    let q=`select count(*)from user `;
        try{
        connection.query(q,(err,result)=>{
        if(err) throw err;
            // console.log(result[0][ "count(*)"]);
            // res.send(result[0][ "count(*)"]);
        res.render("home.ejs",{result});
       
       
        });

    }catch(err){
       res.send("some error in Db");
    }
    
 });


 // show route 
   
 app.get("/user",(req,res)=>{
 
  let q=`select * from user `;
      try{
        connection.query(q,(err,result)=>{
        if(err) throw err;
       
        res.render("route.ejs",{result});
        // console.log(result );

        });

      }catch(err){
      res.send("some error in Db");
      }
    

 });

 // edit detail 
 app.get("/user/:id/edit", (req,res)=>{
  let {id}=req.params;
  let q=`select * from user where id='${id}'`;
     try{
        connection.query(q,(err,result)=>{
        if(err) throw err;
        let user=result[0];
        res.render("edit.ejs",{user});
        });

      }catch(err){
      res.send("some error in Db");
      }
 
 });

 // updated details 
 app.patch("/user/:id", (req,res)=>{
  let {id}=req.params;
   let q=`select * from user where id='${id}'`;
 let {password:formpass, username: newusername}=req.body;
 console.log("req.body =", req.body);
  console.log("typed password =", "|" + formpass + "|");
      try{
        connection.query(q,(err,result)=>{
        if(err) throw err;
        let user=result[0];
       if(formpass!=user.password){
        res.send("wrong password");
       }
       else {
              q2=`UPDATE user SET  username= '${newusername}' where id='${id}'`;
        
              connection.query(q2,(err,result)=>{
              if(err) throw err;
              let user=result[0];
            res.redirect("/user");
              });

            
       }
      

        });

      }catch(err){
      res.send("some error in Db");
      }
   
 })

// create new user 
app.get("/user/new",(req,res)=>{
  res.render("newuser.ejs");
});
app.post("/user/new",(req,res)=>{
  console.log(req.headers["content-type"]);
  let {id,username,email,password}=req.body;
  console.log(req.body);
  let newuser =[id,username,email,password];
  console.log(newuser);
let q="INSERT into user (id,username,email,password) values (?,?,?,?)";
connection.query(q,newuser,(err,result)=>{
  if(err) return res.send("erro");
  res.redirect("/user");
});
  
});



// Delete post in detail 
app.delete("/user/:id",(req,res)=>{
  let {id}=req.params;
  let q="Delete from user where id=?";
  connection.query(q,[id],(err,result)=>{
    if(err) {
      console.log(err);
      return res.send("error");
    }
    res.redirect("/user");


  }); 
})

app.listen(port,()=>{
  console.log("port 8080 is listening ");
})


// connection.end();