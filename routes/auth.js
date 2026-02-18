const express = require('express');
const router = express.Router();
const User = require('../models/User');
const {forwardAuthenticated} = require('../middleware/auth');

router.get('/register', forwardAuthenticated, (req, res) => {
    res.render('register' , {message : req.flash('error')});
});

router.post('/register' , async (req, res) => {
    try {
        const {name , email , password , password2} = req.body;
        if(!name || !email || !password ){
            req.flash('error' , 'fill all fields');
            return res.redirect('/auth/register');
        }
        if(password !== password2){
            req.flash('error' , 'passwords do not match');
            return res.redirect('/auth/register');
        }
        let user = await User.findOne({email});
        if(user){
            req.flash('error' , 'email already exists');
            return res.redirect('/auth/register');
        }
        user = new User({name , email , password});
        await user.save();
        req.flash('success' , 'you are now registered and can log in');
        res.redirect('/auth/login');
    } catch(err){
        console.error(err);
        req.flash('error' , 'something went wrong');
        res.redirect('/auth/register');
    }
});

// Login route
router.get('/login', forwardAuthenticated, (req, res) => {
  res.render('login', { messages: req.flash() });
});

// Login handle
router.post('/login', async (req, res) => {
    try{
        const {email , password} = req.body;
        if(!email || !password){
            req.flash('error' , 'fill email and password');
            return res.redirect('/auth/login');
        }
        const user = await User.findOne({email});
        if(!user){
            req.flash('error' , 'invalid email or password');
            return res.redirect('/auth/login');
        }
        const match = await user.comparePassword(password);
        if(!match){
            req.flash('error' , 'invalid email or password');
            return res.redirect('/auth/login');
        }

        req.session.userId = user._id;
        req.session
        req.flash('success' , 'you are now logged in');
        res.redirect('/dashboard');
    }catch(err){
        console.error(err);
        req.flash('error' , 'something went wrong');
        res.redirect('/auth/login');
    }
});

router.get('/logout' , (req, res) => {
    req.session.destroy(err => {
        res.clearCookie('connect.sid');
        res.redirect('/auth/login');
    });
}
);

module.exports = router;