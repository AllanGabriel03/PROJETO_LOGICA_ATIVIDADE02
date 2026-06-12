//Pegando elemento do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let num = parseFloat(form_num.get('num'))

    let resultado1 = (num % 3)

    let resultado2 = (num % 7)

    console.log(resultado1)

    console.log(resultado2)

    if(resultado1 == 0 && resultado2 == 0){
        divResultado.innerHTML = `O número ${num} é divisível por 3 e 7`
    }else if(resultado1 == 0 && resultado2 != 0){
        divResultado.innerHTML = `O número ${num} é divisível por 3, mas não por 7`
    }else if(resultado1 != 0 && resultado2 == 0){
        divResultado.innerHTML = `O número ${num} não é divisível por 3, mas é por 7`
    }else{
        divResultado.innerHTML = `O número ${num} não é divisível por 3, e nem por 7`
    }

})