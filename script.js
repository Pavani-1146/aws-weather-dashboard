async function getWeather() {

    const city = document.getElementById("city").value;

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    document.getElementById("result").innerHTML =
        `Searching weather for ${city}...`;

}