const express = require('express');
const router = express.Router();
const passport = require('passport');

const { chat } = require('./controllers');
const { isEmployee } = require('../auth/middlewares');

router.post(
    '/api/ai/chat',
    passport.authenticate('jwt', { session: false }),
    isEmployee,
    chat
);

module.exports = router;