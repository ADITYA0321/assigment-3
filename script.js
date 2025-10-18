const boxes = document.querySelectorAll('.box');
const greetBtn = document.querySelector('.btn');
const input = document.querySelector('.in');
const heading = document.querySelector('h1');

boxes.forEach(box => {
    box.addEventListener('click',() =>{
       

        box.style.backgroundColor = box.id
    });
});


greetBtn.addEventListener('click', ()=>{
    const name = input.value.trim();
    heading.textContent = name ? `Hello, ${name}`:"Hello";
});