//Cria uma constante IDADE_MINIMA = 18. Cria uma lista de objetos [{}] representando visitantes (com nome e idade). Usa um let para acumular strings com os nomes dos visitantes autorizados. Corre um loop pela lista aplicando um if para verificar a idade com base na constante e monte a string final.
let idade_minima = 18;
let autorizados = [];
let visitantes = [
    {nome: 'Diego-Santos', idade:24},
    {nome: 'Carlos-Jose', idade:13},
    {nome: 'Bruno-Andrade', idade:16},
    {nome: 'Pedro-Medeiros', idade:26},
    {nome: 'Guilherme-Carvalho', idade:11},
    {nome: 'Marcos-Dos-Santos', idade:34},
    {nome: 'Jose', idade:22},
    {nome: 'Felipe-Hiago', idade:18},
    {nome: 'Thiago-Cesar', idade:29},
    {nome: 'Adrian', idade:13},
    {nome: 'Alexandre', idade:22}
];
for (let temAutorizacao of visitantes) {
    if (temAutorizacao.idade >= idade_minima) {
        autorizados.push(temAutorizacao.nome);
    };
};
console.log(autorizados);