require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5002;

app.get('/piechart/:month/:year', (req, res) => {
    // Handle pie chart data request
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});