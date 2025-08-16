import express from 'express';
import tutionUserAuthRoutes from './routes/tutionAdmin/authRoutes.js';

const appRouter = express();
// Routes
appRouter.use('/tution-users/admin/auth', tutionUserAuthRoutes);

export default appRouter;
