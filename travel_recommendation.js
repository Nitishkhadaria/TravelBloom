const resultContainer = document.getElementById('resultContainer');

function searchCondition() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    resultContainer.innerHTML = ''; // Clear previous results

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            // Task 7: Keyword variations logic
            if (input.includes('beach')) {
                displayRecommendations(data.beaches);
            } 
            else if (input.includes('temple')) {
                displayRecommendations(data.temples);
            } 
            else if (input.includes('country')) {
                // For countries, we usually want to show the cities within them
                // Flattening the array to show all cities from all matched countries could be one way,
                // or just picking the first country found. 
                // Given the instructions imply generic keywords, we will display a mix of cities 
                // from the countries array if "country" is typed.
                
                // However, if the user types a specific country name (extra credit logic),
                // we could filter. But for the basic task requirement of "country" keyword:
                
                // Helper to get all cities from the country array
                let allCities = [];
                data.countries.forEach(country => {
                    allCities = allCities.concat(country.cities);
                });
                displayRecommendations(allCities);
            } 
            else {
                resultContainer.innerHTML = '<p style="color: white;">No results found. Try "beach", "temple", or "country".</p>';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultContainer.innerHTML = '<p style="color: white;">An error occurred while fetching data.</p>';
        });
}

function displayRecommendations(data) {
    data.forEach(item => {
        // Create the card container
        const card = document.createElement('div');
        card.className = 'recommendation-card';

        // Create the image
        const img = document.createElement('img');
        img.src = item.imageUrl; 
        img.alt = item.name;

        // Create the content container
        const cardContent = document.createElement('div');
        cardContent.className = 'card-content';

        // Create the name heading
        const name = document.createElement('h3');
        name.textContent = item.name;

        // Create the description paragraph
        const description = document.createElement('p');
        description.textContent = item.description;

        // Append elements
        cardContent.appendChild(name);
        cardContent.appendChild(description);
        card.appendChild(img);
        card.appendChild(cardContent);

        resultContainer.appendChild(card);
    });
}

// Task 9: Clear button logic
function resetSearch() {
    document.getElementById('searchInput').value = '';
    resultContainer.innerHTML = '';
}