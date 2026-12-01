//Recuperando os elementos
function alterarStatus (id) {
    let jogo = document.getElementById(`game-${id}`);
    let imagem = jogo.querySelector('.dashboard__item__img');
    let botao = jogo.querySelector('.dashboard__item__button');
    
    //Devolvendo a cor do botão para azul quando disponivel
    let alugado = botao.classList.contains('dashboard__item__button--return');

    botao.textContent = alugado ? 'Devolver' : 'Alugar';

    //Mudando o status da imagem e do botão
    if (imagem.classList.contains('dashboard__item__img--rented')) {
        //Adiciona uma confirmação antes de devolver o jogo
        if (confirm(`Você tem certeza que deseja devolver este jogo?`)) {
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';         
        }
    
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
    }


}