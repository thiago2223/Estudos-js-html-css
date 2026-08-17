let lista = ['Maçã', 'Laranja', 'Pera', 'Limão', 'Abacate'];
let listaUl = document.createElement('ul');
let body = document.getElementsByTagName('body');
body[0].appendChild(listaUl);
let listaNoBody = document.getElementsByTagName('ul');
for (let i = 0; i < lista.length; i++) {
    let li = document.createElement('li');
    let liText = document.createTextNode(lista[i]);
    li.appendChild(liText);
    listaNoBody[0].appendChild(li);
};