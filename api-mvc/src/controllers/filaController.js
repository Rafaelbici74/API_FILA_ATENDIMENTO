const express = require('express');
const router = express.Router();

let fila = [];

exports.AddInFila=(req, res) => {
    const{nome} = req.body

    if(nome == ""){
    return res.status(200).json({
        sucess: false,
        error: "O campo nome não pode ficar vazio."
    })
    }

    fila.push({ nome })

    return res.status(201).json({
        sucess: true,
        mensagem: `Cliente ${nome} adicionado na fila!`
    },
    )
}

exports.getFila=(req, res) => {

    if(fila.length === 0){
    return res.status(200).json({
        sucess: false,
        error: "Ninguem na fila."
    })
    }

    return res.status(200).json({
        sucess: true,
        totalNaFila: fila.length,
        Lista: (fila)
    })
}

exports.getProx=(req, res) => {

    if(fila.length === 0){
    return res.status(200).json({
        sucess: false,
        error: "Ninguem na fila."
    })
    }

    let prox = fila[0];
    return res.status(200).json({
        sucess: true,
        proximo: prox.nome
    }, fila.shift()
    )
}

exports.getAten=(req, res) => {

    if(fila.length === 0){
    return res.status(200).json({
        sucess: false,
        error: "Ninguem na fila."
    })
    }

    let prox = fila[0];
    return res.status(200).json({
        sucess: true,
        emAtendimento: `Paciente em atendimento: ${prox.nome}`
    }
)
}