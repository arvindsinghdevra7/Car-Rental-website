const Car = require('../models/Car');

// SB car laao
const getAllCars = async (req,res)=>{
    try{
        const cars = await Car.find();
        res.json(cars);
    }catch(error){
        res.status(500).json({message:error.message});
    }
}

// new car add
const createCar = async (req,res)=>{
    try{
        const car = new Car(req.body);
        const savedCar = await car.save();
        res.status(201).json(savedCar);
    }catch(error){
        res.status(400).json({
            message:error.message
        })
    }
}


// Ek car laao (ID se)
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Car update karo
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    res.json(car);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Car delete karo
const deleteCar = async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: 'Car deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllCars, createCar, getCarById, updateCar, deleteCar };


