let pessoa = {
    nome: 'matheus',
    idade: 29,
    falar: () => console.log('olá'),
    soma: (a, b) => a + b
};
console.log(pessoa.nome);
console.log(pessoa.idade);
console.log(pessoa.falar());
console.log(pessoa.soma(2, 3));