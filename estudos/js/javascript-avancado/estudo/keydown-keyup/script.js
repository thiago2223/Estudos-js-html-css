//keydown
document.addEventListener('keydown', function (event){
    if(event.key === 'Enter'){
        console.log('apertou enter');
    };
});
document.addEventListener('keyup', function (e) {
    if(event.key === 'Enter') {
        console.log('soltou enter');
    };
});