let title = document.querySelector('#title');
console.log(title);
//innerHTML
title.innerHTML = 'Titulo alterado com innerHTML';
console.log(title);
//textContent - melhor
let title2 = document.querySelector('#title2');
title2.textContent = 'Titulo alterado com textContent';
console.log(title2);