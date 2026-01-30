// API KEY - 6aefe30610c64e46b8f4b130a7427473
document.addEventListener('DOMContentLoaded', async () => {
    const API_URL = 'https://newsapi.org/v2/everything?q=tesla&from=2025-12-29&sortBy=publishedAt&apiKey=6aefe30610c64e46b8f4b130a7427473';
    const response = await fetch(API_URL);
    console.log(response);    
    const data = await response.json();
    console.log(data);

    const row = document.getElementsByClassName('row')[0];
    for (let i = 0; i < data.articles.length; i++) {
        const api = data.articles[i];
        const singleCard = `<div class="card" style="width: 18rem;">
                        <img src="${api.urlToImage}" class="card-img-top" style="height:220px; object-fit: contain;" alt="${api.title}">
                        <div class="card-body">
                          <h5 class="card-title">${api.title}</h5>
                          <a href="${api.url}" class="btn btn-primary">Read More</a>
                        </div>
                      </div>`;
        const col = document.createElement("div");
        col.classList.add('col-3', 'm-2');
        col.innerHTML = singleCard;
        row.appendChild(col);
    }

})
