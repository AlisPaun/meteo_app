async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "3844803b465beb61fd43fd946abae5fa"; // Inserisci la tua API key di OpenWeather
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=it`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.cod === 200) {
    const result = `
      <h2>${data.name}</h2>
      <p>${data.weather[0].description}</p>
      <p>🌡️ ${data.main.temp} °C</p>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
    `;
    document.getElementById("weatherResult").innerHTML = result;
  } else {
    document.getElementById("weatherResult").innerHTML = "<p>Oopsy.</p>";
  }
}
