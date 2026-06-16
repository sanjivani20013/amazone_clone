const express = require('express');
const port = 3000;
const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get('/home', (req, res) => {
    res.render("home");
});

app.get('/about', (req, res) => {
    res.render("about");
});

app.get('/services', (req, res) => {
    res.render("services");
});

app.get('/contact', (req, res) => {
    res.render("contact");
});

app.listen(port, () => {
    console.log("Server is Running on Port 3000");
});