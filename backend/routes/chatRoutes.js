const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { login, chat } = require('../controllers/chatController');

router.post('/login', login);
router.post('/chat', auth, chat);

module.exports = router;