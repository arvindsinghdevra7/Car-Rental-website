const express = require('express')
const router = express.Router();
const {getAllCars,createCar,getCarById,updateCar,deleteCar} = require('../controllers/carController')

// GET /api/cars → sabhi cars laao
router.get('/',getAllCars);

// POST /api/cars → nayi car add karo
router.post('/',createCar);

// GET /api/cars/:id → ek car ID se
router.get('/:id', getCarById);

// PUT /api/cars/:id → car update karo
router.put('/:id', updateCar);

// DELETE /api/cars/:id → car delete karo
router.delete('/:id', deleteCar);

module.exports=router