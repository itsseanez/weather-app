const searchButton = document.querySelector('button');
const inputLocation = document.querySelector('input')

searchButton.addEventListener('click', (e) => {
    e.preventDefault();
    const query = inputLocation.value;

    fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${query}?unitGroup=metric&key=UVGPFZHAGKCPJKAGAXGZJNVLK&contentType=json`, {
        "method": "GET",
        "headers": {}
    })
        .then(response => {
            if (!response.ok) {
                throw response;
            }
            return response.json();
        })
        .then(data => {
            console.log("Weather data obtained:", data);
        })
        .catch(error => {
            if (error.text) {
                error.text().then(errorMessage => {
                    console.error("Error fetching weather data:", errorMessage);
                });
            } else {
                console.error("Network or other error");
            }
        });
});