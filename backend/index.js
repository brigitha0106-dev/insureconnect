require("dotenv").config();

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');

let app = express();
const port = process.env.PORT || 4321;

app.use(bodyParser.urlencoded({ extended: true, limit: '150mb' }));
app.use(bodyParser.json({ limit: '150mb' }));
app.use(cors());
app.use(helmet({ crossOriginResourcePolicy: false }));

app.use(function (req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS,PUT,PATCH,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type,Authorization,token');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
});

const userRoutes = require('./src/routes/user.routes');
app.get('/test', (req, res) => res.json({ message: 'server works' }));
app.use(userRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('DATABASE CONNECTED SUCCESSFULLY');
        console.log('Connected DB Name:', mongoose.connection.name);
    })
    .catch((err) => console.log('Error connecting to database:', err));

app.listen(port, function () {
    console.log("SERVER RUNNING ON PORT:" + port);
});