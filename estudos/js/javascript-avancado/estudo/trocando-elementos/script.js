//criar um elemento
let el = document.createElement('h3');
el.classList = 'teste-class';
let text = document.createTextNode('texto do h3 | teste');
el.appendChild(text);
console.log(el);
//selecionar o elemento que eu vou mudar
let title = document.querySelector('#title');
console.log(title);
//selecionar o pai do elemento
//let body = document.querySelector('body'); ou
let elemento_pai = title.parentNode;
elemento_pai.replaceChild(el, title);
