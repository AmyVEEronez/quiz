function vperg1(botaoClicado,opcaoSelecionada){
    if(opcaoSelecionada == 'c1'){
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp1').innerHTML = "Parabens, você acertou!"
    } 
    else{
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp1').innerHTML = "Ops, errou! Vai tentar de novo?"
    }
}

function vperg2(botaoClicado,opcaoSelecionada){
    if(opcaoSelecionada == 'b2'){
        var respCerta = document.getElementById('b2');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp2').innerHTML = "Parabens, você acertou!"
    } 
    else{
        var respCerta = document.getElementById('b2');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp2').innerHTML = "Ops, errou! Vai tentar de novo?"
    }
}

function vperg3(botaoClicado,opcaoSelecionada){
    if(opcaoSelecionada == 'c3'){
        var respCerta = document.getElementById('c3');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp3').innerHTML = "Parabens, você acertou!"
    } 
    else{
        var respCerta = document.getElementById('c3');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp3').innerHTML = "Ops, errou! Vai tentar de novo?"
    }
}






