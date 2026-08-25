const express = require('express');
const foodItemService = require('../services/foodItemService');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const foodItem = await foodItemService.createFoodItem(req.body);
    return res.status(201).json(foodItem);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message, errors: err.errors });
    }
    return res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const foodItem = await foodItemService.getFoodItemById(req.params.id);
    return res.status(200).json(foodItem);
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
  }
});

module.exports = router;
