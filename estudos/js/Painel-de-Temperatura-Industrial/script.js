//Cria uma constante ZONA_PERIGO = 40 (graus). Cria um let contador chamado alertasAtivos = 0. Cria uma lista de objetos [{}] representando sensores de uma fábrica (com sensorID e temperaturaAtual). Usa um loop para verificar cada sensor. Se a temperatura ultrapassar a constante, aumente o contador let e altere a propriedade do objeto diretamente dentro da lista para status: "CRÍTICO". No final, mostre a lista modificada e o total de alertas.
const zona_perigo = 40;
let alertasAtivos = 0;
let sensores = [
    {sensorID: 'f790d', temperaturaAtual:45, status: ''},
    {sensorID: '3442', temperaturaAtual:23, status: ''},
    {sensorID: 'k55n9', temperaturaAtual:-12, status: ''},
    {sensorID: '28xq', temperaturaAtual:31, status: ''},
    {sensorID: '11e5t', temperaturaAtual:65, status: ''}
]
for (let sensor of sensores) {
    if (sensor.temperaturaAtual > 40) {
        alertasAtivos += 1;
        sensor.status = 'Crítico!'
    }
    if (sensor.temperaturaAtual <= 40) {
        sensor.status = 'normal'
    }
};
console.log(sensores);