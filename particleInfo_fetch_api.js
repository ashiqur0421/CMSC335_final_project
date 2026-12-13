/****
    Fetches particle information from Wikipedia using the Wikipedia API.
****/
async function fetchParticleInfo(title) {
    const url = new URL("https://en.wikipedia.org/w/api.php"); // USING WIKIPEDIA API 
    url.search = new URLSearchParams({
        action: "query",  
        prop: "extracts",  // specifies that we want the extract (summary) of the page
        titles: title, // the title of the Wikipedia page we want to fetch
        redirects: "1",  // automatically follow redirects if the title is a redirect
        exintro: "1", // only return the introduction part of the wiki page
        explaintext: "1", // return plain text instead of HTML
        format: "json", 
        formatversion: "2",
        origin: "*" // allows cross-origin requests
    });
    const response = await fetch(url); //fetching the data from the wikipedia api
    if (!response.ok) {
        throw new Error(`Wikipedia returned HTTP ${response.status}`);
    }
    const data = await response.json();
    const info = data.query?.pages?.[0]; // getting the first article that was returned from the api
    if (!info?.extract) {
        throw new Error(`No introduction found for ${title} in Wikipedia`);
    }
    return info;
}

function particle_selection(selector) {
    const section = document.querySelector(selector); // getting the section of the page that contains the particle buttons and info display
    const info = section.querySelector(".particle-info");
    let latestRequest = 0; // handling order of multiple requests (particle buttons) to ensure only the latest request's response is displayed

    section.querySelectorAll(".particle-btn").forEach(button => {
        button.addEventListener("click", async () => {
            const label = button.textContent.trim(); // getting the label of the button that was clicked i.e. the particle name
            const title = label === "Tau" ? "Tau (particle)" : label; // Tau has a different title on Wikipedia
            const request = ++latestRequest;

            try {
                const info_page = await fetchParticleInfo(title);
                if (request !== latestRequest){ // if the request is not the latest, don't display the info from this request
                    return;
                }
                info.innerHTML = 
                    `<fieldset>
                        <legend></legend>
                        <p></p>
                        <a>Read more on Wikipedia</a>
                    </fieldset>`;
                info.querySelector("legend").textContent = info_page.title;
                info.querySelector("p").textContent = info_page.extract; // getting the introduction extract from the Wikipedia page and displaying it in the info section
                info.querySelector("a").href = `https://en.wikipedia.org/?curid=${info_page.pageid}`; // link to the current Wikipedia page for the particle
            } catch (error) {
                if (request === latestRequest) {
                    info.textContent = `Could not load information about ${label}.`;
                    console.error(error);
                }
            }
        });
    });
};

particle_selection("#fermions");
particle_selection("#bosons");

