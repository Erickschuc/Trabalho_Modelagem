let cadastrarLote = document.getElementById('cadastrarLote')
let resLote = document.getElementById('resLote')

cadastrarLote.addEventListener('click', (e)=>{
    e.preventDefault()

    fetch('https://dummyjson.com/users')
    .then(resp => resp.json())
    .then(dadosDummy => {
        console.log(dadosDummy.users)
        console.log('---- antes ----------')
        // https://sequelize.org/docs/v6/core-concepts/model-querying-basics/#creating-in-bulk
        dadosDummy.users.forEach(dad => {
            const val = {
                primeiroNome: dad.firstName,
                sobrenome: dad.lastName,
                idade: dad.age,
                email: dad.email,
                telefone: dad.phone,
                endereco: dad.address.address,
                cidade: dad.address.city,
                estado: dad.address.state,
                dataNascimento: dad.birthDate
            }
            valores.push(val)
        })
        console.log(valores)
        console.log('-------------')

        fetch(`http://localhost:3000/usuario/lote`,{
            method: 'POST',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(valores)
        })
        .then(resp => resp.json())
        .then(dados => {
            console.log('Retorno dos dados')
            console.log('======================')
            console.log(dados)

            // A tabela vai aqui depois

            // ------------------------------
            // formatação da tabela dinâmica
            resLote.innerHTML = ` `
            resLote.innerHTML += ` 
                <table class="container-tabela">
                ${gerarHeadTabela()}
                ${gerarBodyTabela(dados)}
                </table>
            `


        })
        .catch((err)=>{
            console.error('Erro ao gravar os dados', err)
        })     

    })
    .catch((err)=>{
        console.error('Não foi possível carrgar os dados',err)
    })

})