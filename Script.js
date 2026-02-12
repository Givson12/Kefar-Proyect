/* =====================
   CARRUSEL INFINITO
===================== */

const track = document.querySelector('.carousel-track');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

const cards = [...track.children];
const cardWidth = cards[0].offsetWidth + 20;

cards.forEach(card => {
    track.appendChild(card.cloneNode(true));
    track.insertBefore(card.cloneNode(true), track.firstChild);
});

let position = cardWidth * cards.length;
track.scrollLeft = position;

function move(to) {
    track.scrollTo({ left: to, behavior: 'smooth' });
}

next.onclick = () => {
    position += cardWidth;
    move(position);

    setTimeout(() => {
        if (position >= cardWidth * cards.length * 2) {
            position = cardWidth * cards.length;
            track.scrollLeft = position;
        }
    }, 400);
};

prev.onclick = () => {
    position -= cardWidth;
    move(position);

    setTimeout(() => {
        if (position <= cardWidth) {
            position = cardWidth * cards.length;
            track.scrollLeft = position;
        }
    }, 400);
};

/* =====================
   MAPA + FILTRO
===================== */

const properties = [
    { title: "Apartamento Bogotá", price: "$420.000.000", city: "bogota", lat: 4.711, lng: -74.072 },
    { title: "Casa Medellín", price: "$2.500.000 / mes", city: "medellin", lat: 6.244, lng: -75.581 },
    { title: "Apartamento Cali", price: "$380.000.000", city: "cali", lat: 3.451, lng: -76.532 }
];

const map = L.map('map').setView([4.57, -74.29], 6);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let markers = [];

function render(city) {
    document.getElementById('results').innerHTML = '';
    markers.forEach(m => map.removeLayer(m));
    markers = [];

    const filtered = properties.filter(p => p.city === city);

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<h3>${p.title}</h3><p>${p.price}</p>`;
        document.getElementById('results').appendChild(card);

        const marker = L.marker([p.lat, p.lng])
            .addTo(map)
            .bindPopup(`<strong>${p.title}</strong><br>${p.price}`);
        markers.push(marker);
    });

    if (filtered.length) {
        map.setView([filtered[0].lat, filtered[0].lng], 12);
    }
}

document.getElementById('locationSelect').addEventListener('change', e => {
    if (e.target.value) render(e.target.value);
});
