const dealHolder = document.getElementById("GamesHolder");

async function CallDeals() 
{
    const searchInput =  document.getElementById('searchBox').value.toLowerCase();
    if(searchInput.trim().length === 0)
    {
        return;
    }
        try {
            const request = await fetch(`https://www.cheapshark.com/api/1.0/games?title=${searchInput}`);
            const repo = await request.json();

            dealHolder.innerHTML = "";
            repo.forEach(game => {
                dealHolder.appendChild(displayDeals(game));
            });
        } catch (error) {
            alert(error);
            return;
        }
}

function displayDeals(game)
{
    const name = game.external;
    const salePrice = game.cheapest;
    const image = game.thumb;
    const gameID = game.cheapestDealID;

    const card = document.createElement("div");
    card.className = "col";
    card.innerHTML = `
    <div class="card text-center mb-3" style="width: 18rem; height: 28rem;">
        <img src="${image}" class="card-img-top" alt="${name} game cover" style="width: 18rem; height: 10rem;">
        <div class="card-body">
        <h5 class="card-title">${name}</h5>
        <p class="card-text">Price</p>
        <p>${salePrice}</p>
        <a href="https://www.cheapshark.com/redirect?dealID=${gameID}" class="btn btn-light" role="button">Check Out</a>
        </div>
    </div`;

    return card;
}