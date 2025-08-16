import express from 'express';
import { loginTutionUser, registerTutionUser } from '../../controller/tutionAdmin/authController.js';

const router = express.Router();

router.post('/register', registerTutionUser);
router.post("/login", loginTutionUser);


export default router;
