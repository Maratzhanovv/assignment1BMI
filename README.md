### BMI calculator

Name: Magzhan Assankhan 
Group: SE-2512

**Objective:** Calculate BMI from weight in kilograms and height in metres using an Express server.

### 1. Start the server

Run `npm ci`, then `npm start`. Open http://localhost:3000.

![Express server running on port 3000](screenshoots/server.png)

### 2. Submit the form

GET / displays the form. The Calculate BMI button sends weight and height to POST /calculate-bmi.

![BMI form with 78 kg and 1.78 m entered](screenshoots/form.png)

### 3. Display the result

The server calculates weight / (height * height). For 78 kg and 1.78 m, the page shows 24.62 and the Normal category in green.

![BMI result of 24.62 in the Normal category](screenshoots/result.png)

### 4. Check invalid input

Both values must be finite numbers greater than zero. Entering zero for weight returns an error message.

![Validation message for invalid input](screenshoots/error.png)

### Reflection

I used Express to read the weight and height from the form and calculate BMI. I tested it with 78 kg and 1.78 m and got 24.62, then tried an invalid value to check the error message.
