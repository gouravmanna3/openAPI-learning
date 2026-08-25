const FoodItem = require('../models/FoodItem');

const createFoodItem = async (data) => {
  return FoodItem.create(data);
};

const getFoodItemById = async (id) => {
  let foodItem;
  try {
    foodItem = await FoodItem.findById(id);
  } catch (err) {
    if (err.name === 'CastError') {
      const e = new Error('Invalid id format — expected a UUID');
      e.status = 400;
      throw e;
    }
    throw err;
  }

  if (!foodItem) {
    const err = new Error('Food item not found');
    err.status = 404;
    throw err;
  }
  return foodItem;
};

module.exports = {
  createFoodItem,
  getFoodItemById,
};
