let title = document.querySelector('#title');
title.addEventListener('mouseover', function () {
    this.style.backgroundColor = 'yellow';
});
//mouse out
title.addEventListener('mouseout', function() {
    this.style.backgroundColor = 'white';
});

let subtitle = document.querySelector('#title2');
let legenda = document.querySelector('#legenda-teste');
subtitle.addEventListener('mouseover', () => legenda.classList.remove('hide'));
subtitle.addEventListener('mouseout', () => legenda.classList.add('hide'));

