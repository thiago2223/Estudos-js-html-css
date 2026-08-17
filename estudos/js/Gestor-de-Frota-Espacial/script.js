/**O Cenário: Você está desenvolvendo o sistema de controle de uma estação espacial que precisa gerenciar uma frota de naves e monitorar quais estão em missão e quanto combustível total a estação possui.

Passo 1 (A Estrutura da Nave): Crie uma função construtora Nave(nome, combustivel, emMissao) que servirá como molde para instanciar cada veículo espacial com suas respectivas propriedades.

Passo 2 (A Estação e o Armazenamento): Crie uma função fábrica criarEstacao(). Dentro dela, declare uma lista privada (um array vazio como const frota = []) para funcionar como o hangar onde as naves válidas ficarão guardadas na memória.

Passo 3 (O Método de Adicionar com Validação): Na fábrica, crie um método para adicionar naves à frota. Ele deve usar um if para validar a nave antes de dar um .push() no seu hangar: o combustível deve ser maior ou igual a 50 e o nome deve ser válido (não pode ser uma string vazia).

Passo 4 (O Processamento dos Dados): * Crie um método que use um laço for para percorrer o hangar, ler o combustível de cada nave salva e retornar a soma total de combustível da frota.

Crie um método que use filter para selecionar do hangar apenas as naves que estão em missão (emMissao === true) e, em seguida, use map para retornar um novo array contendo apenas os nomes dessas naves selecionadas.

Dados para teste: const navesTeste = [{ nome: "Apollo 11", combustivel: 85, emMissao: true }, { nome: "Falcon Heavy", combustivel: 40, emMissao: false }, { nome: "Voyager 1", combustivel: 95, emMissao: true }, { nome: "", combustivel: 100, emMissao: false }, { nome: "Sputnik", combustivel: 30, emMissao: true }];*/
function Nave(nome, combustivel, emMissao) {
    this.nome = nome;
    this.combustivel = combustivel;
    this.emMissao = emMissao;
};
function criarEstacao() {
    frota = [];
    return {
        adicionarNave(nave) {
            if(nave.nome !== '' && nave.combustivel >= 50) {
                frota.push(nave)
                console.log(`nave adicionada com sucesso`);
            } else {
                console.log(`Erro. Nome invalido ou combustivel abaixo de 50!`)
            };
        };
    };
};
calcularCombustivelTotal() {
    let combustivelTotal = 0;
    for(let i =0; i < frota.length; i++) {
        
    }
}