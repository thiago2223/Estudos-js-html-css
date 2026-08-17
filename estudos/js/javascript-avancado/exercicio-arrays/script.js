// .map .filter e .reduce vs for
/*let numeros [2, 4, 8, 9];
let numerosVezesDois = []
for(let i = 0; i < numeros.length; i++) {
    numerosVezesDois.push(numeros[i] * 2)
}*/
let numeros = [2, 4, 8, 9];
const numerosVezesDois = numeros.map(function(numeros) {
    return numeros * 2;
});
console.log(numerosVezesDois);
const numerosVezesDoisArrow = numeros.map(numeros => numeros * 2);
console.log(numerosVezesDoisArrow);


const nomes = ['Thiago Cesar', 'Juliano Andre', 'Julion CESAR'];
const nomesMinusculos = nomes.map(function (nomes) {
    return nomes.toLowerCase();
});
console.log(nomes);
console.log(nomesMinusculos);

const numerosFiltrados = numeros.filter(function (numero) {
    return numero % 2 === 0;                                              //só aceita valores booleanos  
});
console.log(numerosFiltrados);

const soma_Numeros = numeros.reduce(function (valorAcumulador, valorArray) {
    return valorAcumulador + valorArray;
}, 0)
console.log(soma_Numeros)



const pessoas = [
    { nome: "Mariana", idade: 42 },
    { nome: "Lucas", idade: 15 },
    { nome: "Ana", idade: 28 },
    { nome: "Bruno", idade: 12 },
    { nome: "Beatriz", idade: 37 },
    { nome: "Igor", idade: 45 },
    { nome: "Daniela", idade: 19 },
    { nome: "Gustavo", idade: 31 },
    { nome: "Helena", idade: 26 },
    { nome: "Carlos", idade: 44 },
    { nome: "Tatiana", idade: 17 },
    { nome: "Samuel", idade: 24 },
    { nome: "Olívia", idade: 39 },
    { nome: "Eduardo", idade: 13 },
    { nome: "Renata", idade: 35 },
    { nome: "Nicolas", idade: 27 },
    { nome: "Fernanda", idade: 41 },
    { nome: "Pedro", idade: 18 },
    { nome: "Juliana", idade: 29 },
    { nome: "Vinícius", idade: 22 },
    { nome: "Gabriel", idade: 33 },
    { nome: "Camila", idade: 14 },
    { nome: "Rodrigo", idade: 40 },
    { nome: "Larissa", idade: 25 },
    { nome: "Rafael", idade: 36 },
    { nome: "Amanda", idade: 21 },
    { nome: "Leonardo", idade: 43 },
    { nome: "Isabela", idade: 16 },
    { nome: "Matheus", idade: 30 },
    { nome: "Letícia", idade: 32 }
];
//filtrar entre menores e maiores de 18 anos
const pessoasFiltradas = pessoas.reduce(function (valorAcumulador, valorArray) {
    const maiorOuMenor = valorArray.idade >= 18 ? 'maiores' : 'menores';
    valorAcumulador[maiorOuMenor].push(valorArray);
    return valorAcumulador;
}, {maiores: [], menores: []});
console.log(pessoasFiltradas);