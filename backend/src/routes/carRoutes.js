const express = require('express')
const router = express.Router();
const {getAllCars,createCar,getCarById,updateCar,deleteCar} = require('../controllers/carController')
const { protect, adminOnly } = require('../middleware/authMiddleware');

// public route (koi bi dekh skta h)
// GET /api/cars → sabhi cars laao
router.get('/',getAllCars);
// GET /api/cars/:id → ek car ID se
router.get('/:id', getCarById);


// private route (sirf login user dekh skte h)
// POST /api/cars → nayi car add karo
router.post('/',protect,adminOnly,createCar);

// PUT /api/cars/:id → car update karo
router.put('/:id',protect,adminOnly, updateCar);

// DELETE /api/cars/:id → car delete karo
router.delete('/:id',protect,adminOnly, deleteCar);

module.exports=router