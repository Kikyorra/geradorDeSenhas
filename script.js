let botao = document.getElementById('gerar');
let senha = document.getElementById('senha');
let tamanho = document.getElementById('tamanho');

let caracteres =
'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%';

botao.addEventListener('click', function(){
    let senhaFinal = '';

    let quantidade = tamanho.value;

    for(let i = 0; i < quantidade; i++){
        let numeroAleatorio =
        Math.floor(Math.random() * caracteres.length);

        senhaFinal += caracteres[numeroAleatorio];
    }

    senha.textContent = senhaFinal;

});