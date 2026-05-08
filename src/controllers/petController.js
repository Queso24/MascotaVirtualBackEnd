const Measurement = require('../models/Measurement');

exports.getPetStatus = async (req, res) => {
  try {
    const lastMeasurement = await Measurement.findOne({ userId: req.user.userId })
      .sort({ timestamp: -1 });

    let health = 100;
    let mood = 'happy';
    let message = '¡Me siento genial hoy! 😊';
    let lastGlucose = lastMeasurement ? lastMeasurement.value : 100;

    if (lastMeasurement) {
      if (lastGlucose > 180 || lastGlucose < 70) {
        health = 60;
        mood = 'worried';
        message = '¡Cuidado! Tu glucosa está fuera de rango. 😟';
      } else if (lastGlucose > 140 || lastGlucose < 80) {
        health = 85;
        mood = 'neutral';
        message = 'Todo va bien, pero mantente atento. 👍';
      }
    } else {
      message = '¡Hola! Aún no tengo datos tuyos. ¿Cómo te sientes?';
    }

    res.json({
      health,
      mood,
      lastGlucose,
      message
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estado de la mascota', error: error.message });
  }
};
