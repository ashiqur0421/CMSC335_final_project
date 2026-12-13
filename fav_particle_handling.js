/*** 
 * Loads the list of saved particles from the server (from MongoDB).
 */
async function loadSavedParticles() {
    const fav_list = document.querySelector("#saved-particles");

    try {
        const response = await fetch("/favorites");
        if (!response.ok) {
            throw new Error("Request to fetch favorites failed");
        }
        const fav_particles = await response.json();

        let list = "";
        for (let i = 0; i < fav_particles.length; i++) {
            list += "<li></li>";
        }
        fav_list.innerHTML = list;

        fav_particles.forEach((elem, index) => {
            fav_list.children[index].textContent = elem.particle;
        });
    } catch (error) {
        fav_list.textContent = "Could not load saved particles.";
    }
}

loadSavedParticles();