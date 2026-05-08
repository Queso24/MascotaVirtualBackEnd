const Meal = require('../models/Meal');

exports.getMeals = async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.userId })
      .sort({ timestamp: -1 });
    
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el historial de comidas', error: error.message });
  }
};

exports.addMeal = async (req, res) => {
  try {
    const { name, calories, portion, emoji, timestamp } = req.body;
    
    const meal = new Meal({
      userId: req.user.userId,
      name,
      calories,
      portion,
      emoji,
      timestamp: timestamp || new Date()
    });

    await meal.save();
    res.status(201).json(meal);
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar el alimento', error: error.message });
  }
};
