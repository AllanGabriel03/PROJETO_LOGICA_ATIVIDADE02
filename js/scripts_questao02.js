//Pegando elemento do DOM
const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

//Capturando eventos do submit
formDados.addEventListener('submit', evt => {

    evt.preventDefault()

    const form_num = new FormData(formDados)

    let codigo = (form_num.get('codigo'))

    let senha = parseFloat(form_num.get('senha'))


    const codigoCorreto = "ABCD1234"

    const senhaCorreta = 1234

    console.log(codigoCorreto)

    console.log(senhaCorreta)

    if(codigo == codigoCorreto && senha == senhaCorreta){
        divResultado.innerHTML = `ACESSO PERMITIDO`
    }else{
        divResultado.innerHTML = `ACESSO NEGADO`
    }

})