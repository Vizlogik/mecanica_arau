document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Fecha todos os outros itens (opcional - comportamento de acordeão único)
            faqItems.forEach(i => i.classList.remove('active'));

            // Abre o item clicado se ele não estava aberto
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});

const PLACE_ID = 'SEU_PLACE_ID_AQUI';
const API_KEY = 'SUA_CHAVE_API_AQUI';

async function fetchGoogleReviews() {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews,rating&key=${API_KEY}&language=pt-BR`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const reviews = data.result.reviews;

        const container = document.querySelector('.grid-reviews');
        container.innerHTML = ''; // Limpa o que está lá

        reviews.forEach(review => {
            container.innerHTML += `
                <div class="review-card">
                    <div class="review-top">
                        <img src="${review.profile_photo_url}" alt="${review.author_name}" class="user-img">
                        <div class="user-meta">
                            <h4>${review.author_name}</h4>
                            <div class="review-date">${review.relative_time_description}</div>
                        </div>
                        <i class="fab fa-google google-icon-card"></i>
                    </div>
                    <div class="stars-gold-small">
                        ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                    </div>
                    <p class="review-text">"${review.text}"</p>
                </div>
            `;
        });
    } catch (error) {
        console.error('Erro ao carregar avaliações:', error);
    }
}

// Inicia a busca ao carregar a página
fetchGoogleReviews();