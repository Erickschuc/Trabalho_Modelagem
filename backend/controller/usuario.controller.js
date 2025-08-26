const Usuario = require('../models/Usuario')

const cadastrarLote = async (req,res)=>{
    const valores = req.body

    try{
        const dados = await Usuario.bulkCreate(valores)
        res.status(201).json(dados)
    }catch(err){
        console.error(`Erro ao cadastrar dados!`,err)
        res.status(500).json({message: 'Erro ao cadastrar dados!'})
    }
}

const cadastrar = async (req,res)=>{
    const valores = req.body

    try{
        const dados = await Usuario.create(valores)
        res.status(201).json(dados)
    }catch(err){
        console.error(`Erro ao cadastrar dados!`,err)
        res.status(500).json({message: 'Erro ao cadastrar dados!'})
    }
}

const grafico = async (req,res)=>{
    try{
        const dados = await Usuario.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error(`Erro ao listar dados do gráfico!`,err)
        res.status(500).json({message: 'Erro ao listar dados do gráfico!'})
    }
}
const buscarNome = async (req,res)=>{
    const valor = req.params.pesquisaNome
    console.log(valor)
    try{
        const dados = await Usuario.findOne({where: {primeiroNome: valor}})
        if(dados === null){
            console.log('Usuário não encontrado!')
            res.status(404).json({message: 'Usuário não encontrado!'})
        }else{
            console.log(dados)
            res.status(200).json(dados)
        }
    }catch(err){
        console.error(`Erro ao listar dados do gráfico!`,err)
        res.status(500).json({message: 'Erro ao listar dados do gráfico!'})
    }
}

module.exports = { cadastrarLote, cadastrar, grafico, buscarNome }