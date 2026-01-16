function calcular() {

    const metodo = document.getElementById('metodo_pagamento').value;
    const taxaMarcada = document.querySelector('input[name="taxa_servico"]:checked').value;
    const couvertMarcado = document.querySelector('input[name="couvert"]:checked').value;
    let valorInicial = Number (document.getElementById('valor').value);
    const numeroPessoas = Number (document.getElementById('numpessoa').value);

  
    let resultado = valorInicial;


    if (taxaMarcada === "sim") {
        resultado += valorInicial * 0.10;
    }

    if (couvertMarcado === "sim"){
        resultado += 10;
    }

    if (metodo === "credito"){
        resultado += valorInicial * 0.04;
    }
    else if (metodo === "debito"){
        resultado += valorInicial * 0.02;
    }

    let porpessoa = resultado / numeroPessoas;
    let textoFormatado = "R$ " + resultado.toFixed(2);
    document.getElementById('valor-resultado').innerText = textoFormatado;
    document.querySelector('label[for="result"]').innerText = "R$ " + porpessoa.toFixed(2);

    
}

const btn = document.getElementById('select-btn');
const optionsList = document.getElementById('select-options');


btn.addEventListener('click', function() {
    console.log("Cliquei no botão!"); // Veja se isso aparece no F12
    optionsList.classList.toggle('show');
});


const todasOpcoes = document.querySelectorAll('.select-options li');
const textoBotao = document.getElementById('selected-value');
const inputEscondido = document.getElementById('metodo_pagamento');
const lista = document.getElementById('select-options');

todasOpcoes.forEach(opcao => {
    opcao.addEventListener('click', () => {
        // 1. Pega o texto e o valor da opção clicada
        const valorSelecionado = opcao.getAttribute('data-value');
        const textoSelecionado = opcao.innerText;

        // 2. Atualiza o que o usuário vê no botão
        textoBotao.innerText = textoSelecionado;

        // 3. Guarda o valor no input para o seu cálculo funcionar
        inputEscondido.value = valorSelecionado;

        // 4. Fecha a lista
        lista.classList.remove('show');
        
        console.log("Selecionado:", inputEscondido.value);
    });
});
