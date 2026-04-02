import express from 'express';
import { saveFAQs, getFAQs, saveMapSettings } from '../controllers/contactPageController.js';

const router = express.Router();

// FAQ Routes
router.get('/faqs', getFAQs);
router.post('/faqs', saveFAQs);

// Map Routes
router.post('/map-settings', saveMapSettings);

export default router;