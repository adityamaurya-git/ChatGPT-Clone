const express = require('express');
const router = express.Router();

const controller = require('../controllers/message.controller');
const middleware = require('../middlewares/auth.middleware');

// GET
router.get('/:chatId', middleware.authUser, controller.getMessages);

module.exports = router;