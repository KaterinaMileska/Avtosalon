// Кога ќе кликнеш на автомобилската картичка, да се отвори модал со податоци

const modal = document.getElementById('carModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.close-btn');

const cars = [
  {
    title: 'BMW Модел 1',
    img: 'https://images.pexels.com/photos/2127039/pexels-photo-2127039.jpeg',
    desc: 'Силен и елегантен BMW модел со перформанси што ќе ве воодушеват.'
  },
  {
    title: 'BMW Седан',
    img: 'https://images.pexels.com/photos/951318/pexels-photo-951318.jpeg',
    desc: 'Удобен и стилски BMW седан за сите ваши потреби.'
  },
  {
    title: 'Црвен автомобил',
    img: 'https://images.pexels.com/photos/8642186/pexels-photo-8642186.jpeg',
    desc: 'Спортски автомобил кој го привлекува вниманието со својот црвен сјај.'
  },
  {
    title: 'Audi RS Q8',
    img: 'https://images.pexels.com/photos/5733723/pexels-photo-5733723.jpeg',
    desc: 'Моќен SUV со модерна технологија и луксузен дизајн.'
  },
  {
    title: 'Црн автомобил',
    img: 'https://images.pexels.com/photos/12086936/pexels-photo-12086936.jpeg',
    desc: 'Автомобил со динамичен изглед и одлична управливост.'
  },
  {
    title: 'Автомобил на пат',
    img: 'https://images.pexels.com/photos/13627425/pexels-photo-13627425.jpeg',
    desc: 'Практичен и сигурен автомобил за секојдневно возење.'
  },
];

// Ги земаме сите картички
const carCards = document.querySelectorAll('.car-card');

carCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImg.src = cars[index].img;
    modalTitle.textContent = cars[index].title;
    modalDesc.textContent = cars[index].desc;
  });
});

// Затворање на модалот
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Затвори ако кликнеш надвор од содржината
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
