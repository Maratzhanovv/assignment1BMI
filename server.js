const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/form.html');
});


app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body?.weight);
  const height = Number(req.body?.height);

  if (!Number.isFinite(weight) || weight <= 0 ||
    !Number.isFinite(height) || height <= 0) {
    return res.status(400).send('Enter a positive weight and height. <a href="/">Try again</a>');
  }

  const bmi = weight / (height * height);
  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send('Values are outside the calculator range. <a href="/">Try again</a>');
  }

  let category;
  if (bmi < 18.5) {
    category = 'Underweight';
  } else if (bmi < 25) {
    category = 'Normal';
  } else if (bmi < 30) {
    category = 'Overweight';
  } else {
    category = 'Obese';
  }

  res.send(`
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="/style.css">
    <h1>Your BMI is ${bmi.toFixed(2)}</h1>
    <p class="${category}">${category}</p>
    <a href="/">Calculate again</a>
  `);
});

app.listen(3000, () => console.log('Open http://localhost:3000'));
