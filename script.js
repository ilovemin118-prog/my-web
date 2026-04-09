const btn = document.getElementById('btn');
const box1 = document.querySelector('.box-N'); // เลือกกล่องหลักที่เราจะเล่นด้วย

btn.addEventListener('click', function() {
  // สลับคลาส .box-Y ให้กับตัว box
    box1.classList.add('box-Y');
});

const Home = document.getElementById('Home');
Home.addEventListener('click',function() {
    box1.classList.remove('box-Y')
});

const Catalog = document.getElementById('Catalog');
Catalog.addEventListener('click',function() {
    box1.classList.remove('box-Y')
});

const Contact = document.getElementById('Contact');
Contact.addEventListener('click',function() {
    box1.classList.remove('box-Y')
});