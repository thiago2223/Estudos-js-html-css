function digaOi() {
    console.log('oi');
};
digaOi();
function soma(a, b) {
    const soma = a + b;
    console.log(`soma: ${soma}`);
};
soma(2, 4);
function multp(a, b) {
    const mult = a * b;
    return mult;
}
const resultado = multp(2, 4);
console.log(resultado);

const saudacao = function(nome) {
    console.log('olá ${nome');
};
saudacao('  matheus');
function criarCelular(marcaCelular, tamanhoCelular, capacidadeDaBateria) {
    return {
        marcaCelular, //marcaCelular: marcaCelular
        tamanhoCelular, //tamanhoCelular: tamanhoCelular
        capacidadeDaBateria, //capacidadeDaBateria: capacidadeDaBateria
        ligar() {
            console.log('ligando')  //ligar: function() {console.log('ligando')}
        }                                   
    }
}
const celular_1 = criarCelular('Samsung', 5.5, 5000);
console.log(celular_1);
function Celular(marcaCelular, tamanhoCelular, capacidadeDaBateria) {
    this.marcaCelular = marcaCelular, 
    this.tamanhoCelular = tamanhoCelular, 
    this.capacidadeDaBateria = capacidadeDaBateria, 
    this.ligar = function(){
        console.log('ligando...')
    }                                
}
const celular = new Celular('asus', 5.5, 5000);
console.log(celular)