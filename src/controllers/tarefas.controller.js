import * as service from '../services/tarefas.service.js'

export async function listar(req, res){
  const filtro = {}

  if (req.query.disponivel !== undefined){
    if (!['true', 'false'].includes(req.query.disponivel)){
      throw new service.ErroDeValidacao('Disponivel deve ser true ou false')
    }
    filtro.disponivel = req.query.disponivel === 'true'
  }

  res.json(await service.listarLivros(filtro))}

export async function cadastrar(req, res){
  const livro = await service.cadastrarLivro(req.body ?? {})
  res.status(201).json(livro)
}

export async function buscarPorId(req, res){
  const livro = await service.buscarPorId(req.params.id)
  res.json(livro)
}

export async function atualizar(req, res){
  const livro = await service.atualizarLivro(req.params.id, req.body ?? {})
  res.json(livro)
}

export async function remover(req, res){
  await service.removerLivro(req.params.id)
  res.status(204).end()
}