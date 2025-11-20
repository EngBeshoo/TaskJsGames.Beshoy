class GameAPI {
    constructor() {
        this.all_game = [];
        this.detail = [];
        this.apiKey = '5442362ab2msh48013f8a8b37a87p17a2b7jsndbf46129891b';
        this.apiHost = 'free-to-play-games-database.p.rapidapi.com';
    }

    async call_api(term) {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': this.apiHost
            }
        };

        let repo = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${term}`, options);
        repo = await repo.json();
        this.all_game = repo;

        ui.display(this.all_game);
    }

    async call_details(game_id) {
        cover.classList.remove('d-none');
        show.classList.add('d-none');
        cover.classList.add('z-3');

        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': this.apiHost
            }
        };

        let xx = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${game_id}`, options);
        xx = await xx.json();
        this.detail = xx;

        ui.display_detail(this.detail);
    }
}


class UI {
    display(all_game) {
        let cont = '';

        for (let i = 0; i < all_game.length; i++) {
            let index = all_game[i].id;

            cont += `
            <div onclick="app.call_details(${index})" class="col-md-3 col-sm-6 pt-5 inner">
              <div class="data p-2">
                <div class='position-relative'>
                    <img class="w-100 limit rounded-2" src="${all_game[i].thumbnail}">
                    <div class='layer position-absolute'></div>
                </div>
                <div class='d-flex justify-content-between pt-2'>
                    <p class="h5 text-light">${all_game[i].title.split(' ').slice(0,3).join(' ')}</p>
                    <button class="bg-info btn rounded-2"> free</button>
                </div>
                <p class='text-center text-light text-opacity-50 pt-2'>
                    ${all_game[i].short_description.split(' ').slice(0,10).join(' ')}
                </p>
                <div class="d-flex justify-content-between border-black pt-2">
                    <p class="text-light bg">${all_game[i].genre}</p>
                    <p class="text-light bg">${all_game[i].platform}</p>
                </div>
              </div>
            </div>`;
        }

        show.innerHTML = cont;
    }


    display_detail(detail) {
        let conta = `
        <div class="pt-5">
          <div class="container text-light">
            <div class="d-flex justify-content-between">
                <p class="h2">Details Game</p>
                <i onclick='ui.out()' class="fa-solid fa-x" style="color: #ffffff;"></i>
            </div>

            <div class="d-flex flex-md-row flex-sm-column media">
                <div class="col-md-5 p-3 imdd">
                    <img class='w-100' src="${detail.thumbnail}" alt="">
                </div>

                <div class="col-md-7">
                    <p class="h4">Title: ${detail.title}</p>
                    <p class="h5">Category:
                        <span class="bg-info rounded-2 text-black">${detail.genre}</span>
                    </p>
                    <p class="h5">Platform:
                        <span class="bg-info rounded-2 text-black">${detail.platform}</span>
                    </p>
                    <p>Status: <span>${detail.description}</span></p>

                    <button class="btn btn-outline-info text-light">Show Game</button>
                </div>
            </div>
          </div>
        </div>`;

        cover.innerHTML = conta;
    }

    out() {
        cover.classList.add('d-none');
        show.classList.remove('d-none');
    }
}

let show = document.getElementById('show');
let cover = document.getElementById('can');

let app = new GameAPI();
let ui = new UI();

let link = document.querySelectorAll('.nav-link');
for (let i = 0; i < link.length; i++) {
    link[i].addEventListener('click', function (e) {
        app.call_api(e.target.innerHTML);
    });
}

app.call_api('MMORPG');
