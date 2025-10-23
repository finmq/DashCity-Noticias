document.addEventListener('DOMContentLoaded', function() {
    const highlightContainer = document.getElementById('highlight-container');
    const newsContainer = document.getElementById('news-container');

    // Simulação de dados de notícias
    const noticias = [
        {
            title: "Novas tecnologias vão transformar o mercado de trabalho",
            description: "Estudos indicam que a inteligência artificial mudará a forma como trabalhamos nos próximos 10 anos.",
            imgSrc: "img/tecnologia.png"
        },
        {
            title: "Manutenção nas ruas de Mativuna",
            description: "O prefeito de Mativuna declarou o reparo das ruas nos principais bairros. Moradores agradecem, mas reclamam do grande número de veículos de construão pelas ruas.",
            imgSrc: "img/veiculos.png"
        },
        {
            title: "Campeonato Brasileiro está em sua Reta Final",
            description: "Faltam apenas 9 rodadas para o fim do campeonato brasileiro. Especialistas discutem sobre o campeão, além da grande mudança na competição no ano que vem.",
            imgSrc: "img/futebol.png"
        },
        {
            title: "Uso de celulares nas escolas continua recorrente",
            description: "Crianças e adolescentes continuam utilizando o celular na maioria das escolas mesmo depois da decretação da lei. Que medidas devem ser tomadas para que isso se resolva?",
            imgSrc: "img/celular.png"
        }
    ];

    // Renderizar destaque principal (primeira notícia)
    const destaque = noticias[0];
    highlightContainer.innerHTML = `
        <img src="${destaque.imgSrc}" alt="Imagem destaque">
        <div class="highlight-text">
            <h3>${destaque.title}</h3>
            <p>${destaque.description}</p>
        </div>
    `;

    // Renderizar demais notícias
    noticias.slice(1).forEach(noticia => {
        const card = document.createElement('div');
        card.classList.add('news-card');
        card.innerHTML = `
            <img src="${noticia.imgSrc}" alt="Imagem da notícia">
            <div class="content">
                <h3>${noticia.title}</h3>
                <p>${noticia.description}</p>
            </div>
        `;
        newsContainer.appendChild(card);
    });
});
