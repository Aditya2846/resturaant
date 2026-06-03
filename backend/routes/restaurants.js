const express = require('express');
const {
    getRestaurants,
    getRestaurant,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant
} = require('../controllers/restaurantController');

const { protect, authorize } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinary');

const router = express.Router();

router.get('/', getRestaurants);
router.get('/:id', getRestaurant);

// Admin only routes
router.use(protect);
router.use(authorize('admin'));

router.post('/', upload.single('image'), createRestaurant);
router.put('/:id', upload.single('image'), updateRestaurant);
router.delete('/:id', deleteRestaurant);

module.exports = router;
