//Pegando elemento do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let nome = (form_num.get('nome'))

    let preco = parseFloat(form_num.get('preco'))


    if(preco < 10){
        valordeVenda = ((preco) + (preco * 0.7)) 
        divResultado.innerHTML = `${nome} está no valor de ${valordeVenda}`

    }else if(preco >= 10 && preco <= 30){

        valordeVenda = ((preco) + (preco * 0.5)) 
        divResultado.innerHTML = `${nome} está no valor de ${valordeVenda}`
    }else if(preco >= 30 && preco <= 50){

        valordeVenda = ((preco) + (preco * 0.4)) 
        divResultado.innerHTML = `${nome} está no valor de ${valordeVenda}`
    }else{

        valordeVenda = ((preco) + (preco * 0.3)) 
        divResultado.innerHTML = `${nome} está no valor de ${valordeVenda}`
    }

})