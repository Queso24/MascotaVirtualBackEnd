const express = require('express');
const router = express.Router();
const measurementController = require('../controllers/measurementController');
const petController = require('../controllers/petController');
const mealController = require('../controllers/mealController');
const authMiddleware = require('../middleware/auth');

router.get('/measurements', authMiddleware, measurementController.getMeasurements);
router.post('/measurements', authMiddleware, measurementController.addMeasurement);
router.get('/pet/status', authMiddleware, petController.getPetStatus);

// Rutas de Alimentos
router.get('/meals', authMiddleware, mealController.getMeals);
router.post('/meals', authMiddleware, mealController.addMeal);

module.exports = router;
