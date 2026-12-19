
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const studentRoutes = require('./routes/studentroutes');
const staffRoutes = require('./routes/staffroutes');
const departmentRoutes = require('./routes/departmentroutes');
const parentRoutes = require('./routes/parentroutes');

app.use('/student', studentRoutes);
app.use('/staff', staffRoutes);
app.use('/department', departmentRoutes);
app.use('/parent', parentRoutes);

app.get('/', (req, res) => {
    res.send('Hello World');
});

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('DB Connected');

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    })
    .catch((error) => {
        console.log('MongoDB Error:', error.message);
    });
