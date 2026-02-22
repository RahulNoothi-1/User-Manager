const mysql = require('mysql2');
const { faker, tr } = require('@faker-js/faker');

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:'RahuL@*!1h',
});


  let q = "INSERT INTO user(id,username,email,password) VALUES ?";

  try{
  conn.query( q ,[data],(err, result) => {
    if (err) throw err;
    console.log(result);
   });
 }
  catch(err){
   console.log(err);
  }

  conn.end();

  // this is to get user from the @faker-js/faker pack
 let getRandomUser = ()=>{
   return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
   ];
 }
// this to get 100 user information from pack and push() it in data array
let data = [];
 for( let i =1 ; i<=100; i++){
  data.push(getRandomUser());
 }