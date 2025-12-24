import express from 'express';
import weatherRoutes from './weatherRoutes.js';


const router = express.Router();


// Weather records routes
router.use('/weather', weatherRoutes);


export default router;
