

const category = document.getElementById("category");
const amount = document.getElementById("amount");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const message = document.getElementById("message");


const units = {
    length: {
        m: 1,
        km: 1000,
        cm: 0.01
    },

    mass: {
        kg: 1,
        g: 0.001,
        mg: 0.000001
    },

    temperature: {
        C: "Celsius",
        F: "Fahrenheit",
        K: "Kelvin"
    }
};


function updateUnits() {

    const selectedCategory = category.value;
    const unitList = Object.keys(units[selectedCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    unitList.forEach(function (unit) {

        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    if (unitList.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.value = "";
    message.textContent = "";
}


function toCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "K") {
        return value - 273.15;
    }
}


function fromCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "K") {
        return value + 273.15;
    }
}


function convert() {

    const value = Number(amount.value);
    const categoryValue = category.value;
    const from = fromUnit.value;
    const to = toUnit.value;

    if (amount.value.trim() === "" || !Number.isFinite(value)) {
        message.textContent = "Veuillez saisir une valeur valide.";
        result.value = "";
        return;
    }

    let convertedValue;

    if (categoryValue === "length" || categoryValue === "mass") {

        const baseValue = value * units[categoryValue][from];

        convertedValue = baseValue / units[categoryValue][to];

    } else {

        const celsiusValue = toCelsius(value, from);

        if (celsiusValue < -273.15) {
            message.textContent = "Valeur inférieure au zéro absolu.";
            result.value = "";
            return;
        }

        convertedValue = fromCelsius(celsiusValue, to);
    }

    result.value = Number(convertedValue.toFixed(4));

    message.textContent =
        value + " " + from + " = " + result.value + " " + to;
}


category.addEventListener("change", updateUnits);

convertBtn.addEventListener("click", convert);

swapBtn.addEventListener("click", function () {

    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryUnit;

    if (amount.value.trim() !== "") {
        convert();
    }
});


updateUnits();
