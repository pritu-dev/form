import express from "express";
const router = express.Router();
import { index } from "../controllers/authControllers.js";
import { showUser } from "../controllers/authControllers.js";
import { login } from "../controllers/authControllers.js";
import { findUser } from "../controllers/authControllers.js";
import passport from "passport";


router.post("/",index);
router.post("/login",
            passport.authenticate("local",{failureRedirect: '/login'}),
            login);


router.post("/api",passport.authenticate("local"),showUser);
router.get("/findUser",findUser);

export default router;