//Cria uma constante STATUS_ALVO = "banido". Usa um let para criar um contador quantidadeBanidos = 0. Cria uma lista de objetos [{}] com 5 utilizadores (propriedades username e status). Usa um loop à tua escolha para varrer a lista e incrementar o contador let sempre que o status do utilizador for igual à constante.
const status_alvo = 'Banido';
let quantidadeBanidos = 0;
let banidos_nome = [];
let usuarios = [
    {username: 'thiss1010', status: 'normal'},
    {username: 'mygame43_cham', status: 'normal'},
    {username: 'pedro_pepe', status: 'normal'},
    {username: 'proplayeraleatorio', status: 'Banido'},
    {username: 'Roblox', status: 'Banido'}
];
for (let banido of usuarios) {
    if (banido.status === status_alvo) {
        quantidadeBanidos += 1;
        banidos_nome.push(banido.username);
    };
};
console.log(`Banidos: ${quantidadeBanidos}. São eles: ${banidos_nome}`);