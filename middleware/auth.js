
module.exports = {
  ensureAuthenticated: (req, res, next) => {
    if (req.session && req.session.userId) return next();
    req.flash('error', 'ابتدا وارد شوید.');
    res.redirect('/auth/login');
  },
  forwardAuthenticated: (req, res, next) => {
    if (!req.session || !req.session.userId) return next();
    res.redirect('/dashboard');
  }
};
