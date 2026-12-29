const router = require('express').Router();
const users = require('../controllers/userController');
const { requireAuth } = require('../middleware/auth');
const wrap = require('../utils/asyncHandler');

router.post('/register', wrap(users.register));
router.post('/login', wrap(users.login));
router.get('/profile', requireAuth, wrap(users.profile));

module.exports = router;
