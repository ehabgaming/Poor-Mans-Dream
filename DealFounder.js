const dealHolder = document.getElementById("GamesHolder");
const games = [];
let pageNumber = 0;

async function CallDeals() 
{

        try {
            const request = await fetch(`https://www.cheapshark.com/api/1.0/deals?pageNumber=${pageNumber}`);
            const repo = await request.json();
        
            repo.forEach(game => {
                dealHolder.appendChild(displayDeals(game));
                games.push(game);
            });
        } catch (error) {
            alert(error);
            return;
        }
}

function performSearch()
{
    const searchInput =  document.getElementById('searchBox').value.toLowerCase();
    
    dealHolder.innerHTML = "";
    games.forEach(game => {
        let name = game.title.toLowerCase();
        if(name.includes(searchInput))
        {
            dealHolder.appendChild(displayDeals(game));
        }
    });
}

function displayDeals(game)
{
    const name = game.title;
    const normalPrice = game.normalPrice;
    const salePrice = game.salePrice;
    const steamRatingText = game.steamRatingText;
    const image = game.thumb;
    const gameID = game.dealID;

    const rating = {
        "Overwhelmingly Positive": "badge text-bg-success",
        "Very Positive": "badge text-bg-success",
        "Positive": "badge text-bg-success",
        "Mostly Positive": "badge text-bg-success",
        "Mixed": "badge text-bg-warning",
        "Mostly Negative": "badge text-bg-danger",
        "Very Negative": "badge text-bg-danger",
        "Overwhelmingly Negative": "badge text-bg-danger",
    };

    const span = document.createElement("span");
    span.className = rating[steamRatingText] ?? "badge bg-secondary";
    span.textContent = steamRatingText;


    const card = document.createElement("div");
    card.className = "col";
    card.innerHTML = `
    <div class="card text-center mb-3" style="width: 18rem; height: 28rem;">
        <img src="${image}" class="card-img-top" alt="${name} game cover" style="width: 18rem; height: 10rem;">
        <div class="card-body">
        <h5 class="card-title">${name}</h5>
        <div class="rating"></div>
        <p class="card-text">Price</p>
        <p><s>${normalPrice}</s></p>
        <p>${salePrice}</p>
        <a href="https://www.cheapshark.com/redirect?dealID=${gameID}" class="btn btn-light" role="button">Check Out</a>
        </div>
    </div`;

    card.querySelector(".rating").appendChild(span);

    return card;
}

function NextPage()
{
    pageNumber++;
    CallDeals();
}

CallDeals();