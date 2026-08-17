//Crie um array com nomes de 5 filmes. Faça um .forEach() que cria uma tag <li>${filme}</li> para cada um e injeta dentro de uma <ul> vazia no HTML.
let filmes = ['filme1', 'filme2', 'filme3', 'filme4', 'filme5'];
filmes.forEach(film => {
    const li = document.createElement('li');
    let lista = document.getElementById('lista-filmes');
})