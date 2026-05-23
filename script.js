function result() {
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    let height_m = height / 100;
    let calc = weight / (height_m * height_m);

    let bmi = parseFloat(calc.toFixed(2)); 

    let message = "";

    if (bmi < 18.5) {
        message = "Underweight";
    } 
    else if (bmi >= 18.5 && bmi <= 24.9) {
        message = "Healthy";
    } 
    else if (bmi >= 25 && bmi <= 29.9) {
        message = "Overweight";
    } 
    else {
        message = "Obesity";
    }

    document.getElementById("calculate").innerHTML =
        "<span class='resText'>Your BMI is <span class='bmi-value'>" +
        bmi +
        "</span> (" + message + ")</span>";
}