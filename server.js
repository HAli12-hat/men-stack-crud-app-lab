const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require('express')
const morgan = require('morgan')
const dotenv = require('dotenv').config()
const mongoose = require("mongoose")
const methodOverride = require("method-override");
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥸`);
});
const Car = require('./models/car.js')

// Home page
app.get('/', (req,res)=>{
    res.render('home.ejs')
})

// Form to submit new cars
app.get('/cars/new', async (req, res)=>{
    res.render('new.ejs')
})

// List all cars
app.get('/cars', async (req, res)=>{
    const allCars = await Car.find()
    res.render('showall.ejs', {everyCar: allCars})
})

// Delete a specific car
app.delete('/cars/:id', async (req, res)=>{
    const carID = req.params.id
    await Car.findByIdAndDelete(carID)
    res.redirect('/cars')
})

// Visit edit form
app.get('/cars/:id/edit', async (req, res) => {
  const specificCar = await Car.findById(req.params.id)
  res.render('update.ejs', {car: specificCar})
});

// Update a certain car
app.put('/cars/:id', async (req, res)=>{
    const carID = req.params.id
    await Car.findByIdAndUpdate(carID, req.body)
    res.redirect(`/cars/${carID}`)
})


// List a particular car
app.get('/cars/:id', async (req, res)=>{
    const carID = req.params.id
    const specificCar = await Car.findById(carID)
    res.render('showcar.ejs', {car: specificCar})
})


app.post('/cars', async (req, res) => {
    const carData = {}
    carData.name = req.body.name
    carData.description = req.body.description
    carData.image = req.body.image
  let createdCar = await Car.create(carData);
  res.redirect('/cars');
});

app.listen(3000, function(){
  console.log('We are LOCKED and LOADED 🤠');
});