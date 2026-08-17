let x = 0;
let myTimer = setTimeout(() => console.log(`o x é ${x}`), 1500);
x = 6;
if(x > 5) {
    clearTimeout(myTimer);
    console.log(`A let x passou de 5 | x = ${x}`)
};
//clearsetinterval
let myInterval = setInterval(() => console.log('intervalo'), 500);
setTimeout(function() {
    console.log('não precisamos repitir');
    clearInterval(myInterval);
}, 2000);