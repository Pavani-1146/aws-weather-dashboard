async function getWeather() {

    const city =
        document.getElementById("city").value;

    if (!city) {
        alert("Enter a city");
        return;
    }

    document.getElementById("result").innerHTML =
        `Searching weather for ${city}...`;
}