const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const User = require('../models/User');
const {ensureAuthenticated} = require('../middleware/auth');

router.get('/', (req, res) => {
  if (req.session && req.session.userId) return res.redirect('/dashboard');
  res.render('index', { messages: req.flash() });
});

router.get('/dashboard', ensureAuthenticated, async (req, res) => {
  const q = (req.query.q || '').trim();
  const tag = (req.query.tag || '').trim();
  const filter = { user: req.session.userId };
  if (q) filter.$or = [{ title: { $regex: q, $options: 'i' } }, { content: { $regex: q, $options: 'i' } }];
  if (tag) filter.tags = tag;
  const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 }).lean();
  const allNotes = await Note.find({ user: req.session.userId }).lean();
  const tags = [...new Set(allNotes.flatMap(n => n.tags))];
  res.render('dashboard', { notes, tags, q, tag, userName: req.session.userName, messages: req.flash() });
});

router.get('/profile' , ensureAuthenticated , async (req, res) => {
    const user = await User.findById(req.session.userId).lean();
    res.render('profile' , { user, message: req.flash('error') });
});

router.post('/profile' , ensureAuthenticated , async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        if(!user){
            req.flash('error' , 'user not found');
            return res.redirect('/profile');
        }
        user.name = req.body.name || user.name;
        await user.save();
        req.session.userName = user.name;
        req.flash('success' , 'profile updated successfully');
        res.redirect('/profile');
    } catch(err){
        console.error(err);
        req.flash('error' , 'something went wrong');
        res.redirect('/profile');
    }
});

module.exports = router;
