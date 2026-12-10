const express = require('express');
const router = express.Router();
const passport = require('passport');

const { chat } = require('./controllers');

router.post(
    '/api/ai/chat',
    passport.authenticate('jwt', { session: false }),
    chat
);

module.exports = router;
