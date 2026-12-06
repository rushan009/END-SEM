import express from 'express';
const authcontroller = require('../controllers/auth.controller');



const router = express.Router()

router.post('/register', authcontroller.register);
router.post('/login', authcontroller.login);
router.post('/logout', authcontroller.logout);