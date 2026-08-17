/*Calcular o faturamento total gerado apenas pelos cursos da categoria "Tecnologia" que possuem mais de 100 alunos matriculados.

Filter: Manter apenas os cursos onde a categoria é 'Tecnologia' e o número de alunos é maior que 100.

Map: Multiplicar o preço do curso pelo número de alunos (transformando o objeto no valor total arrecadado por aquele curso).

Reduce: Somar o faturamento de todos os cursos que passaram no filtro para dar o valor final.*/
const cursos = [
    { nome: 'JavaScript Avançado', categoria: 'Tecnologia', preco: 200, alunos: 150 },
    { nome: 'Introdução ao Design', categoria: 'Design', preco: 100, alunos: 200 },
    { nome: 'Banco de Dados SQL', categoria: 'Tecnologia', preco: 150, alunos: 80 },
    { nome: 'Desenvolvimento Web Fullstack', categoria: 'Tecnologia', preco: 500, alunos: 120 }
];
let faturamentoTotal = cursos
.filter(cursos => cursos.categoria === 'Tecnologia' && cursos.alunos > 100)
.map(curso => curso.preco * curso.alunos)
.reduce((acc, atual) => acc + atual, 0);
console.log(faturamentoTotal);