let valores = []

let cadastrarLote = document.getElementById('cadastrarLote')
let resLote = document.getElementById('resLote')

let formProduto = document.getElementById('formProduto')
let resProduto = document.getElementById('resProduto')


cadastrarLote.addEventListener('click', (e)=>{
    e.preventDefault()

    fetch('https://dummyjson.com/products')
    .then(resp => resp.json())
    .then(dadosDummy => {
        console.log(dadosDummy.products)
        console.log('---- antes ----------')
        
        dadosDummy.products.forEach(dad => {
            const val = {
                titulo: dad.title,
                descricao: dad.description,
                categoria: dad.category,
                preco: dad.price,
                percentualDesconto: dad.discountPercentage,
                estoque: dad.stock,
                marca: dad.brand,
                imagem: dad.thumbnail
            }
            valores.push(val)

            

        })
        console.log(valores)
        console.log('-------------')

        fetch(`http://localhost:3000/produto/lote`,{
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
            // resLote.innerHTML += ` 
            //     <table class="container-tabela">
            //     ${gerarHeadTabela()}
            //     ${gerarBodyTabela(dados)}
            //     </table>
            // `


        })
        .catch((err)=>{
            console.error('Erro ao gravar os dados', err)
        })
    })
    .catch((err)=>{
        console.error('Não foi possível carrgar os dados',err)
    })

})