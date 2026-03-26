const express = require('express');
const { register, login } = require('../controllers/authController');
const { registerValidation, loginValidation } = require('../middleware/validate');
const limiter = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', limiter, registerValidation, register);
router.post('/login', limiter, loginValidation, login);

module.exports = router;
