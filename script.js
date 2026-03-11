fetch("https://api.open-meteo.com/v1/forecast?latitude=47.9554&longitude=21.7167&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=Europe%2FBerlin")
    .then(response => response.json())
    .then(data => {
        document.getElementById("datum").innerHTML = `Mai dátum: ${data.daily.time[0]}`
        document.getElementById("kelte").innerHTML = `Napkelte: ${data.daily.sunrise[0].substring(11)}`
        document.getElementById("nyugta").innerHTML = `Napnyugta: ${data.daily.sunset[0].substring(11)}`
        document.getElementById("min").innerHTML = `Min. hőmérséklet: ${data.daily.temperature_2m_min[0]} °C`
        document.getElementById("max").innerHTML = `Max. hőmérséklet: ${data.daily.temperature_2m_max[0]} °C`
    })
