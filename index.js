// const express=require("express");
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const app = express();
// const path = require("path");
// const methodOverride = require("method-override");


// app.use(methodOverride("_method"));
// app.use(express.urlencoded({extended:true
// }));
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname,"/views"))

// const connection = mysql.createConnection({
//     host : 'localhost',
//     user :'root',
//     database : 'app2',
//     password: '12345'
// }); 

// let getRandomUser =()=> {
//   return [
//      faker.string.uuid(),
//      faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// let q="INSERT INTO user (id,username, email,password) VALUES ?";

// let data=[];
// for(let i=1; i<=20; i++){
//   data.push(getRandomUser());
// }


// console.log(getRandomUser());


// app.get("/", (req,res)=>{
//      let q= 'select count(*) from user';
//      try{
//     connection.query(q, (err,result) => {
//         if (err) throw err;
//           let count= result[0]["count(*)"];
//            res.render("home.ejs",{count});
//     });
// }catch(err){
//     console.log(err);
//        res.send("some error in DB");
   
// }
// });  


// app.get("/user",(req,res)=>{
//   let q ='select * from user';

//    try{
//     connection.query(q, (err,result) => {
//       if(err) return res.send("de error");
        // 0000000000000000000000000000000000000000000000000000000000000000000000000000000000
//           res.render("showusers.ejs",{users});
//     });
// }catch(err){
//     console.log(err);
//        res.send("some error in DB");
// }
    
// });



// app.get("/user/:id/edit", (req,res)=>{
//   let {id} = req.params;
                                              // -0000000000000000000000000000000
//   if(formpass != user.password){
//     res.send("wrong passeord");
//   }
//   res.send(user);
 



//    try{
//     connection.query(q, (err,result) => {
//         if (err) throw err;
//       let user=result[0];
     
//          res.render("edit.ejs",{user});00000000000000000000000000000000000000000000000
//     });
// }catch(err){
//     console.log(err);
//        res.send("some error in DB");
// }
// });

// //update patch 000000000000000000000000000000000000


//     });
// }catch(err){
//     console.log(err);
//        res.send("some error in DB");            000000000000000000000000000000000
// }
// });

//update patch
// app.patch("/user/:id ", (req,res)=>{
//   res.send("updated");

// });

// app.listen("8080",()=>{
//   console.log("server is listening to port 8080");      0000000000000000000000000000000000000
// });


//temprory code

// const express = require("express");
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const path = require("path");

// const app = express();

// // ✅ FIXED SPELLING
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'app2',
//     password: '12345'
// });

// // Just to test faker
// let getRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// console.log(getRandomUser());


// // ✅ HOME ROUTE
// app.get("/", (req, res) => {
//     let q = 'SELECT COUNT(*) AS count FROM user';

//     connection.query(q, (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         let count = result[0].count;
//         res.render("home.ejs", { count });
//     });
// });


// // ✅ SHOW USERS ROUTE (THIS WAS YOUR ERROR AREA)
// app.get("/user", (req, res) => {
//     let q = 'SELECT * FROM user';

//     connection.query(q, (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         // result IS the users
//         res.render("showusers.ejs", { users: result });
//     });
// });
// // Edit route

// app.get("/user/:id/edit",(req,res)=>{
//   let{id}=req.params;
//   let q=`select * from user where id ='${id}'`;
//    connection.query(q, (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         let count = result[0].count;
//         res.render("home.ejs", { count });
//         res.render("edit.ejs");
//     });
    

//   // console.log(id);
// //   res.render("edit.ejs");
// });

// // ✅ ONLY ONE LISTEN
// app.listen(8080, () => {
//     console.log("Server running on port 8080");
// });

// const express = require("express");
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const path = require("path");

// const app = express();

// // Middleware (needed later for forms)
// app.use(express.urlencoded({ extended: true }));

// // View Engine
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// // MySQL Connection
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'app2',
//     password: '12345'
// });

// // Just to test faker
// let getRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };

// console.log(getRandomUser());

// /* ---------------- HOME ROUTE ---------------- */
// app.get("/", (req, res) => {
//     let q = 'SELECT COUNT(*) AS count FROM user';

//     connection.query(q, (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         let count = result[0].count;
//         res.render("home.ejs", { count });
//     });
// });


// /* ---------------- SHOW USERS ---------------- */
// app.get("/user", (req, res) => {
//     let q = 'SELECT * FROM user';

//     connection.query(q, (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         res.render("showusers.ejs", { users: result });
//     });
// });


// /* ---------------- EDIT USER PAGE ---------------- */
// app.get("/user/:id/edit", (req, res) => {
//     let { id } = req.params;

//     // ✅ Safe query (prevents SQL injection)
//     let q = "SELECT * FROM user WHERE id = ?";

//     connection.query(q, [id], (err, result) => {
//         if (err) {
//             console.log(err);
//             return res.send("Database Error");
//         }

//         let user = result[0];   // single user
//         res.render("edit.ejs", { user });
//     });
// });


// /* ---------------- UPDATE USER ---------------- */
// app.post("/user/:id", (req, res) => {
//     let { id } = req.params;
//     let { username, email, password } = req.body;

//     let q = `
//         UPDATE user 
//         SET username = ?, email = ?, password = ?
//         WHERE id = ?
//     `;

//     connection.query(q, [username, email, password, id], (err) => {
//         if (err) {
//             console.log(err);
//             return res.send("Update Failed");
//         }

//         res.redirect("/user");
//     });
// });


// /* ---------------- SERVER ---------------- */
// app.listen(8080, () => {
//     console.log("Server running on port 8080");
// });






const express = require("express");
const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const path = require("path");
const methodOverride = require("method-override");

const app = express();

// Middleware
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MySQL Connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "app2",
  password: "12345",
});

// ---------- HOME (COUNT USERS) ----------
app.get("/", (req, res) => {
  const q = "SELECT COUNT(*) AS count FROM user";

  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    res.render("home.ejs", { count: result[0].count });
  });
});

// ---------- SHOW ALL USERS ----------
app.get("/user", (req, res) => {
  const q = "SELECT * FROM user";

  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    res.render("showusers.ejs", { users: result });
  });
});

// ---------- EDIT FORM ----------
app.get("/user/:id/edit", (req, res) => {
  const { id } = req.params;
  const q = "SELECT * FROM user WHERE id = ?";

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    if (result.length === 0) {
      return res.send("User Not Found");
    }

    res.render("edit.ejs", { user: result[0] });
  });
});

// ---------- UPDATE USER ----------
app.patch("/user/:id", (req, res) => {
  const { id } = req.params;
  const { username, formpass } = req.body;

  const q = "SELECT * FROM user WHERE id = ?";

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    const user = result[0];

    // Password Check
    if (formpass !== user.password) {
      return res.send("Wrong Password");
    }

    const updateQ = "UPDATE user SET username=? WHERE id=?";

    connection.query(updateQ, [username, id], (err) => {
      if (err) {
        console.log(err);
        return res.send("Update Failed");
      }

      res.redirect("/user");
    });
  });
});

//-------------home page----------------------

app.get("/", (req, res) => {
    res.render("home");   // home.ejs
});

// ---------- START SERVER ----------
app.listen(8080, () => {
  console.log("Server is listening on port 8080");
});