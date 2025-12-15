const searchButton = document.querySelector('button');
const inputLocation = document.querySelector('input');

const fetchWeatherData = async (e) => {
    e.preventDefault();
    const apiKey = 'UVGPFZHAGKCPJKAGAXGZJNVLK';
    const location = inputLocation.value;
    const unitGroup = 'us';
    const contentType = 'json';
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=${unitGroup}&key=${apiKey}&contentType=${contentType}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('Weather Data:', data);
        renderWeatherData(data);
    } catch (error) {
        console.error('Fetching weather data failed:', error);
    }
};

const renderWeatherData = (data) => {
    const dataDiv = document.querySelector('#data');
    dataDiv.innerHTML = '';

    const addressHeading = document.createElement('h1');
    addressHeading.textContent = data.resolvedAddress;

    const conditionsStatus = document.createElement('p');
    conditionsStatus.textContent = `Conditions: ${data.currentConditions.conditions}`;

    const temperatureReading = document.createElement('p');
    temperatureReading.textContent = `Temperature: ${data.currentConditions.temp}`;

    const feelsLikeReading = document.createElement('p');
    feelsLikeReading.textContent = `Feels like: ${data.currentConditions.feelslike}`;

    const description = document.createElement('p');
    description.textContent = `Description: ${data.description}`;

    dataDiv.append(addressHeading, conditionsStatus, temperatureReading, feelsLikeReading, description);
}

searchButton.addEventListener('click', fetchWeatherData);
