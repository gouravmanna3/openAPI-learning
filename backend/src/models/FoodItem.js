const mongoose = require('mongoose');
const crypto = require('crypto');

const foodItemSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => crypto.randomUUID(),
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    servingSize: {
      amount: { type: Number, required: true, min: 0 },
      unit: {
        type: String,
        required: true,
        enum: ['g', 'ml', 'oz', 'cup', 'tbsp', 'tsp', 'piece'],
      },
    },
    calories: { type: Number, required: true, min: 0 },
    macros: {
      fat: { type: Number, required: true, min: 0 },
      carbs: { type: Number, required: true, min: 0 },
      protein: { type: Number, required: true, min: 0 },
      fiber: { type: Number, min: 0, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FoodItem', foodItemSchema);
