//for mysql npm i mysql2
const mysql = require('mysql2');

// creat user information 
const { faker, tr } = require('@faker-js/faker');

// requiring express
const express = require('express');
const app = express();

// set the path
const path = require("path");

//method override in html
const  methodOverride = require('method-override');

// creat id
const {v4 : uuidv4} = require("uuid");
const { render } = require('ejs');


app.use(express.urlencoded({ extended: true }));
// override with POST having ?_method=DELETE
app.use(methodOverride("_method"));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.static(path.join(__dirname,"public")));


const port = 8080;


const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'RahuL@*!1h',
});

//****************routing*******************

app.get('/',(req,res)=>{
  let q = "select count(*) from user;"
  try{ 
    conn.query(q,(err,result)=>{ 

      if(err) throw err;

       console.log(result[0]["count(*)"]); 
       res.render("home.ejs");

       }); 
      }catch(err){ 

        console.log(err);
         res.send("some error in database");

         }
});

app.get("/user",(req,res)=>{
   
  let q = "select * from user ORDER BY username;";
   try{ 
    conn.query(q,(err,result)=>{ 

      if(err) throw err;
      let users = result;
       res.render("showUsers",{users})

       }); 
      }catch(err){ 
        
        console.log(err);
         res.send("some error in database");

         }


});

   app.get("/user/:id/edit" , (req,res)=>{
   
    let {id} = req.params;
    let q = `select * from user where id = '${id}'`;
        try{
      conn.query(q,(err,result)=>{
        if(err) throw err;
        let user = result[0];
        res.render("edit",{ user });
      })

    }catch(err){
      console.log(err);
      res.send("some  error in database");
    }

   });

  app.patch("/user/:id" , (req,res)=>{
    
   let {id} = req.params;
   let { password : formPass , username : Newusername } = req.body;
    let q = `select * from user where id = '${id}'`;
        try{
      conn.query(q,(err,result)=>{
        if(err) throw err;
        let user = result[0];
        if( formPass != user.password){ return res.send("WRONG PASSWORD");}
        else{
          let q2 = `UPDATE user set username = '${Newusername}'  where id = '${id}'`;
          conn.query(q2,(err, result)=>{
            if(err) throw err;
           else{return res.redirect("/user"); }
          });
        }
      });

    }catch(err){
      console.log(err);
      res.send("some  error in database");
    }

  });

  app.delete("/user/:id",(req,res)=>{
  let {id} = req.params;
  let {email : useremail , password : userPass} = req.body;
   let q = `select*from user where id='${id}'`;
   conn.query(q,(err,result)=>{
     if(err) throw err;
     if(useremail == result[0].email && userPass == result[0].password){    
          let q1 = `DELETE FROM user WHERE id ='${id}'`;
         conn.query(q1,(err,result)=>{
          if(err) throw err;
           res.redirect("/user");
         })
     }
     else{
      res.send("WRONG email or password. check it and try agen");
     }
     
   });
  });

  app.get("/user/new",(req,res)=>{
   res.render("newpost");
  });

app.post("/user/add", (req, res) => {
  try {
    let id = uuidv4();
    let { username, email, password } = req.body;

    // basic check if fields are empty
    if (!username || !email || !password) {
      return res.send("Please fill all fields!");
    }

    let q = `INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)`;

    conn.query(q, [id, username, email, password], (err, result) => {
      if (err) {
        console.log("MySQL Error:", err);
        return res.send("Database error");
      }

      res.send("User added successfully!");
      // or redirect: res.redirect("/user");
    });
  } catch (err) {
    console.log("Server error:", err);
    res.send("Some server error occurred");
  }
});

 app.listen(port,()=>{
  console.log(`app is lestening on port ${port}`);
 });
