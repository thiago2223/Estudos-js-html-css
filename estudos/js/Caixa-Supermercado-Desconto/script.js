//Cria uma constante DESCONTO = 0.10 (10%). Cria um let chamado valorFinal = 0. Cria uma lista de objetos [{}] de produtos comprados (com nome e preco). Usa um loop para somar todos os preços na variável let e, logo após o fim do loop, aplica o desconto da constante no valor acumulado.
const desconto = 10;
let valor_final = 0;
let produtosComprados = [
    {nome: 'Bolacha', preco: 12},
    {nome: 'Cafe', preco: 15},
    {nome: 'doce', preco: 5}
]
for (let produto of produtosComprados) {
    valor_final += produto.preco;
};
console.log(valor_final = valor_final / 10);
//matematica simples para aplicar a porcentagem, 100 / 10 é 10, o mesmo se aplica a 20, que daria 5, ou seja, dividindo o valor por 10 ou 5, estou aplicando a porcentagem.
