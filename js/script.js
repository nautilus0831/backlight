const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("bar", y >= header.offsetTop-1);
});

const plus = document.querySelector('.plus');
const Btn = document.querySelector('.Btn');
Btn.addEventListener('click', () => {
    plus.classList.toggle('open');

})

const link = document.querySelectorAll('.plus a');
link.forEach((a) => {
    a.addEventListener('click', () => {
        plus.classList.remove('open');
    })
})

const modal = document.querySelector('#modal');
const modalimg = document.querySelector('#modal-img');
const closeModal = () => modal.classList.remove('show');

document.querySelectorAll('.zoom').forEach((photo) => {
  photo.addEventListener('click', () => {
    modalimg.src=photo.src;
    modal.classList.add('show');
  });
});

modal.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

AOS.init({ duration: 800, once: true })