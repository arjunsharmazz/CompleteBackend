const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('Hello World!day2');
})
app.use(express.json());
app.get('/about', (req, res) => {
    res.send({
        name: 'John Doe',
        age: 30,
        city: 'New York'
    });
})
app.get('/contact', (req, res) => {
    res.send({
        email: 'arjun@gmi.com',
        phone: '123-456-7890',
        address: '123 Main St, Anytown, USA'
    });
})
app.post('/roolno/:roll', (req, res) => {
    res.send({
        name: 'Arjun',
        roll: req.params.roll,
    });
})
app.get('/fetch', (req, res) => {
    const data = fetch("https://arogyamapidatacheck.onrender.com/api/products?page=1&limit=100");
    data.then(res => res.json())
    .then((json) => res.send(json))
    .catch((err) => console.log(err));
        
})
app.post('/signup', (req, res) => {
    res.send({
        msg: 'User signed up successfully',
        user: req.body,
        user2:req.query
    });
});
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});