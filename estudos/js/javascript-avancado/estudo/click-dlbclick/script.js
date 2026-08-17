let btn = document.querySelector('#btn');
console.log(btn);
btn.addEventListener('click', function () {
    console.log('clicou');
    console.log(this);
    this.style.color = 'red';
});
let title = document.querySelector('#title');
let subtitle = document.querySelector('#title2');
title.addEventListener('click', () => subtitle.style.display = 'none');
subtitle.addEventListener('dblclick', () => console.log('clique duplo'));
