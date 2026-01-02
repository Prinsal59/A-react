// console.log('Hello, World!');

// const myfun = (a,b) => a+b;
// console.log(myfun(22,3));
const Express = require('express');
const app = Express();
const PORT = 3000;

app.get('/', (req, res) => {res.send('Hello world');});
app.get('/name', (req, res) => {res.send('welcome  prinsal!!');});
app.get('/student', (req, res) => {res.send('Student Name: prinsal kotadiya, Age: 20');});
app.get('/myname/:fname/:lname', (req, res) => {
    var firstName = req.params.fname;
    var lastName = req.params.lname;
    res.send(`Full Name: ${firstName} ${lastName}`);
});
app.get('/university', (req, res) => {res.send('RKU');});

app.listen(PORT, () => {console.log(`Server is running on http://localhost:${PORT}`);});


// create and point to take to input from user and perform addition , divition,subtriction and multiplication operations.