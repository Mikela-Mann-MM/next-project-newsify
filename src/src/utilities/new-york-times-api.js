const BASE_URL = "https://api.nytimes.com/svc/";

//const API_KEY = import.meta.env.VITE_NYT_API_KEY;
const API_KEY = "DA93phz7dcAfhU8ortNFrrykbamp86lx";

const cache = JSON.parse( localStorage.getItem('cache ') ) ?? {};
// hvis intet cache - send tomt object tilbage

export async function getMostPopular(endpoint, days) {
    const url = new URL(`mostpopular/v2/${endpoint}/${days}.json`, BASE_URL);

    url.searchParams.append('api-key', API_KEY);

    if (cache[url.href] !== undefined) {
        console.log('Returning cached data...');

        return cache[url.href].results;
        // hvis det sker, så stopper resten af koden - derfor ikke nødvendigt med else statement
    }

    console.log('Fetching new data...');

    const response = await fetch(url);
    const data = await response.json();

    cache[url.href] = data;

    localStorage.setItem('cache', JSON.stringify(cache));

    return data.results;
}

