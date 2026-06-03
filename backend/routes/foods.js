const express = require('express');
const {
    getFoods,
    createFood,
    updateFood,
    deleteFood
} = require('../controllers/foodController');

const { protect, authorize } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinary');

const router = express.Router({ mergeParams: true });

router.get('/:restaurantId', getFoods);

// Admin only routes
router.use(protect);
router.use(authorize('admin'));

router.post('/:restaurantId', upload.single('image'), createFood);
router.put('/:id', upload.single('image'), updateFood);
router.delete('/:id', deleteFood);

module.exports = router;
