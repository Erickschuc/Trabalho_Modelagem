const Produto = require('../models/Produto')

const cadastrarLote = async (req,res)=>{
    const valores = req.body

    try{
        const dados = await Produto.bulkCreate(valores)
        res.status(201).json(dados)
    }catch(err){
        console.error(`Erro ao cadastrar dados!`,err)
        res.status(500).json({message: 'Erro ao cadastrar dados!'})
    }
}

const cadastrar = async (req,res)=>{
    const valores = req.body

    try{
        const dados = await Produto.create(valores)
        res.status(201).json(dados)
    }catch(err){
        console.error(`Erro ao cadastrar dados!`,err)
        res.status(500).json({message: 'Erro ao cadastrar dados!'})
    }
}


module.exports = { cadastrarLote, cadastrar }