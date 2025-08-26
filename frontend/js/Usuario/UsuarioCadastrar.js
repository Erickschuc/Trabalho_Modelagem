let cadastrarLote = document.getElementById('cadastrarLote')
let resLote = document.getElementById('resLote')

formUsuario.addEventListener('click', (e)=>{
    e.preventDefault()
    
    resUsuario.innerHTML = ` `
    resUsuario.innerHTML += ` ${gerarFormulario()}`
    
    let cadastrarUsuario = document.getElementById('cadastrarUsuario')
    console.log(cadastrarUsuario)

    cadastrarUsuario.addEventListener('click', (e)=>{
        e.preventDefault()

        let primeiroNome = document.getElementById('primeiroNome').value
        let sobrenome = document.getElementById('sobrenome').value
        let idade = document.getElementById('idade').value
        let email = document.getElementById('email').value
        let telefone = document.getElementById('telefone').value
        let endereco = document.getElementById('endereco').value
        let cidade = document.getElementById('cidade').value
        let estado = document.getElementById('estado').value
        let dataNascimento = document.getElementById('dataNascimento').value

        const valores = {
            primeiroNome: primeiroNome,
            sobrenome: sobrenome,
            idade: idade,
            email: email,
            telefone: telefone,
            endereco: endereco,
            cidade: cidade,
            estado: estado,
            dataNascimento: dataNascimento
        }


        fetch(`http://localhost:3000/usuario`, {
            method: 'POST',
            headers: { 'Content-Type':'application/json'},
            body: JSON.stringify(valores)
        })
        .then(resp => resp.json())
        .then(dados => {
            console.log(dados)

            resUsuario.innerHTML += `Nome: ${dados.primeiroNome} | Sobrenome: ${dados.sobrenome} <br>`
            resUsuario.innerHTML += `Fone: ${dados.telefone} | Nascimento: ${dados.dataNascimento} <br>`
        })
        .catch((err)=>{
            console.error('Erro ao cadastrar os dados', err)
        })

        
    })

})