const Measurement = require('../models/Measurement');

exports.getMeasurements = async (req, res) => {
  try {
    const measurements = await Measurement.find({ userId: req.user.userId })
      .sort({ timestamp: -1 });
    
    res.json(measurements);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener mediciones', error: error.message });
  }
};

exports.addMeasurement = async (req, res) => {
  try {
    const { value, unit, timestamp, notes } = req.body;
    
    const measurement = new Measurement({
      userId: req.user.userId,
      value,
      unit,
      timestamp: timestamp || new Date(),
      notes
    });

    await measurement.save();
    res.status(201).json(measurement);
  } catch (error) {
    res.status(500).json({ message: 'Error al guardar medición', error: error.message });
  }
};
