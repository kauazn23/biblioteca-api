import {ErroDeValidacao, ErroNaoEncontrado} from '../services/tarefas.service.js'

export function tratarRotaNaoEncontrada(req, res){
    res.status(404).json({erro: 'Rota não encontrada'})
}

export function tratarErros(err, req, res, next){
    if (err instanceof ErroDeValidacao){
        return res.status(400).json({erro: err.message})
    }

    if (err instanceof ErroNaoEncontrado){
        return res.status(404).json({erro: err.message})
    }

    if (err instanceof SyntaxError && 'body' in err){
        return res.status(404).json({
            erro: 'JSON malformado'
        })
    }

    console.error(err)

    return res.status(500).json({
        erro: 'Erro interno do servidor'
})
}
