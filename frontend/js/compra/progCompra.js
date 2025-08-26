
let resCompra = document.getElementById('resCompra')
let formCompra = document.getElementById('formCompra')

formCompra.addEventListener('click', (e)=>{
    e.preventDefault()

    resCompra.innerHTML = ''

    let quantidade = Number(document.getElementById('quantidade').value)
    let dataCompra = document.getElementById('dataCompra').value
    
    let formaPagamento = document.getElementById('formaPagamento').value
    let idUsuario = Number(document.getElementById('idUsuario').value)
    let idProduto = Number(document.getElementById('idProduto').value)

    const valores = {
        quantidade: quantidade,
        dataCompra: dataCompra,
        formaPagamento: formaPagamento,
        idUsuario: idUsuario,
        idProduto: idProduto
    }

    fetch(`http://localhost:3000/compra`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados =>{
        console.log(dados)
    })
    .catch((err)=>{
        console.error('Erro ao registrar a compra',err)
    })
})