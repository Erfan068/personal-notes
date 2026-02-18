const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const {ensureAuthenticated} = require('../middleware/auth');

router.get('/create' , ensureAuthenticated , (req, res) => {
    res.render('note_form' , {note :{} , action : '/notes/create' , message : req.flash('error')});
});

router.post('/create' , ensureAuthenticated , async (req, res) => {
    console.log('POST /notes/create - session:', req.session, 'body keys:', Object.keys(req.body || {}));
    if (!req.session || !req.session.userId) {
        console.error('Create note attempt without authenticated session');
        req.flash('error', 'Not authenticated. Please log in.');
        return res.redirect('/auth/login');
    }
    try {
        const {title , content , tags , pinned} = req.body;
        const note = new Note({
            user : req.session.userId,
            title,
            content,
            tags : tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
            pinned: pinned === 'on'
        });
        await note.save();
        req.flash('success' , 'note created successfully');
        res.redirect('/dashboard');
        }
     catch(err){
        console.error('Error creating note:', err);
        if (err.name === 'ValidationError') {
            const msgs = Object.values(err.errors).map(e => e.message).join(' | ');
            req.flash('error', msgs || 'validation error');
        } else {
            req.flash('error' , err.message || 'something went wrong');
        }
        res.redirect('/notes/create');
    }
});

//show edit form
router.get('/edit/:id' , ensureAuthenticated , async (req, res) => {
    const note = await Note.findOne({_id : req.params.id});
    if(!note || note.user.toString() !== req.session.userId){
        req.flash('error' , 'note not found');
        return res.redirect('/dashboard');
    }
    res.render('note_form' , {note , action : `/notes/edit/${note._id}` , message : req.flash('error')});
});

router.post('/edit/:id' , ensureAuthenticated , async (req, res) => {
    console.log('POST /notes/edit', req.params.id, 'session:', req.session, 'body keys:', Object.keys(req.body || {}));
    if (!req.session || !req.session.userId) {
        console.error('Edit note attempt without authenticated session');
        req.flash('error', 'Not authenticated. Please log in.');
        return res.redirect('/auth/login');
    }
    try {
        const note = await Note.findOne({_id : req.params.id});
        if(!note || note.user.toString() !== req.session.userId){
            req.flash('error' , 'note not found');
            return res.redirect('/dashboard');
        }
        const {title , content , tags , pinned} = req.body;
        note.title = title;
        note.content = content;
        note.tags = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [];
        note.pinned = pinned === 'on';
        await note.save();
        req.flash('success' , 'note updated successfully');
        res.redirect('/dashboard');
        }
     catch(err){
        console.error('Error updating note:', err);
        if (err.name === 'ValidationError') {
            const msgs = Object.values(err.errors).map(e => e.message).join(' | ');
            req.flash('error', msgs || 'validation error');
        } else {
            req.flash('error' , err.message || 'something went wrong');
        }
        res.redirect(`/notes/edit/${req.params.id}`);
    }
});

router.post('/delete/:id' , ensureAuthenticated , async (req, res) => {
    try {
        const note = await Note.findOne({_id : req.params.id});
        if(!note || note.user.toString() !== req.session.userId){
            req.flash('error' , 'note not found');
            return res.redirect('/dashboard');
        }
        await note.deleteOne();
        req.flash('success' , 'note deleted successfully');
        res.redirect('/dashboard');
        }
     catch(err){
        console.error(err);
        req.flash('error' , 'something went wrong');
        res.redirect('/dashboard');
    }
});

router.get('/:id' , ensureAuthenticated , async (req, res) => {
    const note = await Note.findOne({_id : req.params.id});
    if(!note || note.user.toString() !== req.session.userId){
        req.flash('error' , 'note not found');
        return res.redirect('/dashboard');
    }
    res.render('note_view' , {note , messages : req.flash()});
});

module.exports = router;