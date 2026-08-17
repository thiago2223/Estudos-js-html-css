//Cria uma constante META_LEITURA = 3. Cria um let chamado livrosLidosCount = 0. Cria uma lista de objetos [{}] representando livros (com titulo e a propriedade booleana lido). Usa um loop para contar quantos livros têm lido: true. No fim, usa um if para verificar se o let atingiu ou superou a meta da constante.
const meta_leitura = 3;
let lidos = 0;
let nomes = []
let livros = [
    {titulo: 'nome1', lido: true},
    {titulo: 'nome2', lido: true},
    {titulo: 'nome3', lido: false}
];
for (let lido of livros) {
    if (lido.lido === true) {
        lidos +=1;
        nomes.push(lido.titulo);
    };
};
console.log(`Livros Lidos: ${lidos}`);
console.log(`Nome: ${nomes}`);