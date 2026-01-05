import express from "express";
const app = express();
const dburl = process.env.MONGO_ATLAS;
import "dotenv/config";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoute.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session";
import MongoStore from "connect-mongo";
import passport from "passport";
import LocalStrategy from "passport-local";
import User from "./models/userModel.js";
import Customer from "./models/customerModel.js";
import Order from "./models/orderModel.js";
import ExpressError from "./ExpressError.js";
app.use(cors());
app.use(express.json());
app.use(cookieParser("secret"));


const store = MongoStore.create({
   mongoUrl : dburl,
   crypto : {
    secret : "mypass"
   },
   touchAfter: 24 * 3600,
});

const sessionOptions = {
      store,
      secret: 'keyboard cat',
      resave: false,
      saveUninitialized: true,
      cookie : {
        expires: Date.now() + 7 * 24 * 60 * 1000,
        maxAge:  + 7 * 24 * 60 * 1000,
        httpOnly : true,
    }
}
app.use(session(sessionOptions));

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(new LocalStrategy(User.authenticate()));

main()
.then(() => {
    console.log("Mongo Atlas starting....");
})
.catch((err) => {
    console.log("error", err);
});

async function main () {
    await mongoose.connect(dburl);
}


// app.use((req,res,next) => {
//     console.log("Middleware 1");
//     next();
// });

// app.use((req,res,next) => {
//     console.log("Middleware 2");
//     next();
// });

// app.get("/register",(req,res) => {
//     let { name} = req.query;
//     if(name === "ram"){
//         res.send("Data")
//     }
//     else{
//         throw new ExpressError(404,"ACCESS DENIED");
//     }
// });


// let checkUsername = ((req,res,next) => {
//   let {username} = req.query;
//      if(username == "jon"){
//         console.log("middleawre 3");
//         next();
//      }
//      else{
//         res.send("not allowed");
//      }
// });
// app.use((req,res,next) => {
//     console.log("Middleware 4 ");
//     next();
// });

// app.get("/login",((req,res) => {
//     res.send("You are logged in....");
// }));

// app.get("/err",(req,res) => {
//     abcd = abcd
// });

app.post("/postUser", async (req,res) => {
 let user = new Order({
    name: "priti",
    age:20
 });
 res.send("ok")
     let data = await user.save();
     console.log(data);
});

// app.get("/showuser", async (req,res,next) => {
//     let data = await Order.findOne({item:"orio"});
//     if(!data){
//        next(new ExpressError(404,"data not found"));
//     }
//     console.log(data);
// });

app.use((err,req,res,next) => {
 let { status=500, message="something went wrong"} = err;
 res.status(status).send(message);
});

















app.use("/users", authRoutes);

app.get("/register", (req, res) => {
    let {name} = req.query;
    req.session.name = name;
    console.log(req.session.name);
    res.send("Server is running");
});

// let add = async () => {
//   let customer = await new Customer({
//      name: "priti",
//   });

// let order1 = await Order.findOne({item:"chips"});
// let order2 = await Order.findOne({item:"samosa"});

//  customer.orders.push(order1);
//  customer.orders.push(order2);

// let data = await customer.save();
// console.log(data);

//     // let orders = await Order.insertMany([
//     //     {item:"chips", price: 10},
//     //     {item:"fruite", price: 30},
//     //     {item:"samosa", price: 12}
//     // ]);
//     //  console.log(orders);
// }

// add();


// app.get("/getcookie",(req,res) => {
//     //  res.cookie("made-in", "India");
//     //  res.cookie("great", "india");
//     res.cookie("country", "India", {signed:true});
//     //  console.log(req.cookies);
//      res.send("hello")
// })


app.listen(8080,() => {
    console.log("app is listening");
})
