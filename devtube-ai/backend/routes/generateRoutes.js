const express = require('express');
const router = express.Router();
const { generate } = require('../controllers/generateController');
const auth = require('../middleware/auth');

router.post('/', auth, generate);

module.exports = router;
