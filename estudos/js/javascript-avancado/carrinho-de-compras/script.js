//Cria uma constante LIMITE_PRECO = 50. Usa um let para iniciar uma variável somaTotal = 0. Cria uma lista de objetos [{}] com 4 produtos (cada um com nome e preco). Usa um laço for para percorrer a lista. Dentro do laço, se o preço do produto for maior que o limite da constante, some o valor na somaTotal. No fim, exibe o total.
const limitePreco = 50;
let somaTotal = 0;
let produtosAcimaDoPreco_Valor = []
let produtosAcimaDoPreco_Nome = []
let produtos = [
    {nome: 'Sabonete', preco: 80},
    {nome: 'Cafe', preco: 130},
    {nome: 'Bolacha', preco: 300},
    {nome: 'Faca', preco: 80}
];
for (let produto of produtos) {
    if(produto.preco > limitePreco) {
        produtosAcimaDoPreco_Valor.push(produto.preco);
        produtosAcimaDoPreco_Nome.push(produto.nome)
    };
    somaTotal += produto.preco;
};
console.log(`produtos acima do preço: ${produtosAcimaDoPreco_Nome.length}. Produtos: ${`${produtosAcimaDoPreco_Nome} Valores: ${produtosAcimaDoPreco_Valor}`}`);
console.log(`Soma Total: ${somaTotal}`);