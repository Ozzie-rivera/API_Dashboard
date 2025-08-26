
const dogOutput = document.getElementById("dog-output");
const catOutput = document.getElementById("cat-output");
const weatherOutput = document.getElementById("weather-output");
const currencyOutput = document.getElementById("currency-output");
const adviceOutput = document.getElementById("advice-output");
const jokeOutput = document.getElementById("joke-output");
const gitHubOutput = document.getElementById("github-output");
const featuredOutput = document.getElementById("publicapi-output");

// functions


// random dog

async function getDogImage() {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();
    

    //clear images
    dogOutput.innerHTML = "";

    //create an image element for each url
    const img = document.createElement("img");
    img.src = data.message;
    img.alt = "Random Dog"

    //append each image to the container
    dogOutput.appendChild(img);
    

};

// random cat

async function getCatImage() {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();
    

    //Clear images

    catOutput.innerHTML = "";

    //create an image element for each url
    const img = document.createElement("img");
    img.src = data[0].url;



    //append each image to the container
    catOutput.appendChild(img);
}

// Weather

async function getWeather() {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m")
    const data = await response.json();
    

    //clear images
    weatherOutput.innerHTML = "";

    //create a image element
    const information = document.createElement("p");
    information.textContent = "Temperature: " + data.current.temperature_2m + "°C";

    weatherOutput.appendChild(information)


}

async function getExchangeRates() {
    const response = await fetch("https://v6.exchangerate-api.com/v6/66a1703ce1387a73824d11c2/latest/USD");
    const data = await response.json();

    currencyOutput.innerHTML = ""; // clear old results

    // Show only a few important ones to keep it neat
    const currenciesToShow = ["EUR", "GBP", "JPY", "AUD", "CAD"];

    currenciesToShow.forEach(currency => {
        const rate = data.conversion_rates[currency];
        const info = document.createElement("p");
        info.textContent = `1 USD = ${rate} ${currency}`;
        currencyOutput.appendChild(info);
    });
}

const githubOutput = document.getElementById("github-output");

async function getGitHubUser() {
    const username = document.getElementById("github-username").value.trim();
    if (!username) {
        githubOutput.textContent = "Please enter a username.";
        return;
    }

    const apiUrl = `https://api.github.com/users/${username}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("User not found");

        const data = await response.json();
        console.log(data);

        githubOutput.innerHTML = "";

        const img = document.createElement("img");
        img.src = data.avatar_url;
        img.alt = `${data.login} avatar`;
        img.style.width = "100px";
        img.style.borderRadius = "50%";

        const info = document.createElement("p");
        info.textContent = `${data.name || data.login} — ${data.public_repos} repos, ${data.followers} followers`;

        const link = document.createElement("a");
        link.href = data.html_url;
        link.textContent = "View Profile";
        link.target = "_blank";

        githubOutput.appendChild(img);
        githubOutput.appendChild(info);
        githubOutput.appendChild(link);
    } catch (error) {
        githubOutput.textContent = "Error: " + error.message;
    }
}



async function getJoke() {
    const response = await fetch("https://api.chucknorris.io/jokes/random")
    const data = await response.json();
    console.log(data);

    jokeOutput.innerHTML = "";

    const information = document.createElement("p");
    information.textContent = data.value

    jokeOutput.appendChild(information);
}



async function getAdvice() {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();

    adviceOutput.innerHTML = "";

    const info = document.createElement("p");
    info.textContent = data.slip.advice;
    adviceOutput.appendChild(info);
}

async function getPublicApiInfo() {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();

    featuredOutput.innerHTML = "";

    const info = document.createElement("p");
    info.textContent = data.slip.advice;

    featuredOutput.appendChild(info);
}




