const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = 'sampadaisagood$girl';

//Route1: create a user using: POST "/api/auth/createuser". no login required
router.post('/createuser',[
    body('name','Enter a valid name').isLength({min:3}),
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password must be atleat 5 characters').isLength({min:5})
] , async (req, res) =>{

    let success = false;
    // if there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success, errors: errors.array()})
    }

    try{
    let user = await User.findOne({email: req.body.email});
    if(user){
        return res.status(400).json({success, error:"Sorry a user wth this email already exists"})
    }

    // used bcrypt to store hash of the password into database instead of password itself
    const salt = await bcrypt.genSalt(10);
    const secPass = await bcrypt.hash(req.body.password, salt);

    // Create new user
    user = await User.create({
        name: req.body.name,
        password: secPass,
        email: req.body.email
    })

    // Accessed users id from mongocompass(out db)
    const data = {
        user:{
            id : user.id
        }
    } 
    const authToken = jwt.sign(data, JWT_SECRET);
    success=true;
    res.json({success, authToken})

    } catch(error){
        success= false;
        console.error(error.message);
        res.status(500).send("Internal server error")
    }
})


//Route2 : Authenticate using: POST "/api/auth/login". no login required
router.post('/login',[
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password cannot be empty').exists()
] , async (req, res) =>{
    
    let success = false;
    // if there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({success, errors: errors.array()})
    }

    const {email, password} = req.body;
    try {
        //check if user exsists
        let user = await User.findOne({email: req.body.email});
        if(!user){
            return res.status(400).json({success, error: "Please enter valid credentials"})
        }

        //compare password entered by user with hash of password inside out db
        const passwordCompare = await bcrypt.compare(password, user.password);
        if(!passwordCompare){
            return res.status(400).json({error: "Please enter valid credentials"})
        }

        // Accessed users id from mongocompass(out db)
        const data = {
            user:{
                id : user.id
            }
        } 
        // jwt token contains 3 parts - header, payload and signature. Here we created token by adding our sign to it.
        const authToken = jwt.sign(data, JWT_SECRET);
        success = true
        res.json({success, authToken})

    } catch(error){
        success= false;
        console.error(error.message);
        res.status(500).send("Internal server error")
    }
})

//Route3 : Get logged in user's data using: POST "/api/auth/getuser". login required
router.post('/getuser', fetchuser , async (req, res) =>{

    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");
        res.send(user);
    } catch(error){
        console.error(error.message);
        res.status(500).send("Internal server error")
    }

})


module.exports = router;