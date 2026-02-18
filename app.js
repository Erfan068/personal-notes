require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const methodOverride = require('method-override');
const expressEjsLayouts = require('express-ejs-layouts');
const app = express();

const connectDB = require('./config/db');
const PORT = process.env.PORT || 3000;

connectDB(process.env.MONGO_URI);

app.set('view engine' , 'ejs');
app.set('views' , path.join(__dirname , 'views'));
app.use(expressEjsLayouts);
app.set('layout', 'layout');

app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname , 'public')));

app.use(session({
    secret : process.env.SESSION_SECRET,
    resave : false,
    saveUninitialized : false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie : {
        maxAge : 1000 * 60 * 60 * 24
    }
}));

app.use(flash());

app.use((req, res, next) => {
   res.locals.user = {id : req.session.userId , name : req.session.userName};
   res.locals.messages = req.flash();
   next();
});

app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth'));
app.use('/notes', require('./routes/notes'));

app.use((req, res) => {
    res.status(404).render('404');
});

app.listen(PORT , () => {
    console.log(`server running on port ${PORT}`);
});