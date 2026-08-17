/*Calcular o valor total em estoque dos eletrônicos que custam mais de R$ 1000.

Filter: Isolar apenas a categoria "Eletrônicos" com preço > 1000.

Map: Multiplicar o preço pela quantidade em estoque (transformar objeto em valor em Reais).

Reduce: Somar todos os valores para obter o faturamento total.*/

const produtos = [
    { nome: 'Notebook', categoria: 'Eletrônicos', preco: 3500, qtd: 2 },
    { nome: 'Mouse', categoria: 'Eletrônicos', preco: 150, qtd: 10 },
    { nome: 'Monitor', categoria: 'Eletrônicos', preco: 1200, qtd: 3 }
];
let faturamentoTotal = produtos
    .filter(p => p.categoria === 'Eletrônicos' && p.preco >= 1000)
    .map(p => p.preco * p.qtd)
    .reduce((acc, atual) => acc + atual, 0);
console.log(faturamentoTotal);


/*Calcular quanto a empresa gastará pagando 10% de bônus apenas para os funcionários ativos.

Filter: Selecionar apenas os funcionários onde ativo === true.

Map: Calcular o valor do bônus (salário * 0.10).

Reduce: Somar todos os bônus calculados.*/

const funcionarios = [
    { id: 1, salario: 5000, ativo: true },
    { id: 2, salario: 8000, ativo: false },
    { id: 3, salario: 4000, ativo: true }
];
let pagamentoBonus = funcionarios
    .filter(func => func.ativo === true)
    .map(func => func.salario * 0.10)
    .reduce((acc, atual) => acc + atual);
console.log(pagamentoBonus);