import * as model from '../models/livros.model.js'

export class ErroDeValidacao extends Error {
  constructor(mensagem) {
    super(mensagem)
    this.name = 'ErroDeValidacao'
  }}

  export class ErroDeNaoEncontrado extends Error {
    constructor(mensagem) {
      super(mensagem)
      this.name = 'ErroDeNaoEncontrado'
    }
  }

  function paraFormatoDaApi(documento) {
    return {
      id: documento._id.toHexString(),
      titulo: documento.titulo,
      autor: documento.autor,
      disponivel: documento.disponivel
    }
  }

  export async function listarLivros(filtro = {}) {
    const documentos = await model.buscarTodas(filtro)
    return documentos.map(paraFormatoDaApi)
  }

  export async function buscarPorId(id) {
    const documento = await model.buscarPorId(id)
    if (!documento) {
      throw new ErroDeNaoEncontrado('Livro não encontrado.')
    }
    return paraFormatoDaApi(documento)
  }

  export async function cadastrarLivro({titulo, autor})
  {
    if(typeof titulo !== 'string' || titulo.trim()) {
      throw new ErroDeValidacao('O titulo não pode estar vazio.')
    }
    if(typeof autor !== 'string' || autor.trim()) {
      throw new ErroDeValidacao('O autor não pode estar vazio.')
    }
  

  const novoLivro = {
    titulo: titulo.trim(),
    autor: autor.trim(),
    disponivel: true
  }

  const insertedId = await model.inserir(novoLivro)

  return paraFormatoDaApi({
    _id: insertedId,
    ...novoLivro
  })
}

export async function atualizarLivro(id, dados){
  const campos = {}

  if (Object.prototype.hasOwnProperty.call(dados, 'titulo')) {
    if (typeof dados.titulo !== 'string' || !dados.titulo.trim()) {
      throw new ErroDeValidacao(
        'O titulo não pode estar vazio.'
      )
}

campos.titulo = dados.titulo.trim()
}
if (Object.prototype.hasOwnProperty.call(dados, 'autor')) {
  if (typeof dados.autor !== 'string' || !dados.autor.trim()) {
    throw new ErroDeValidacao(
      'O autor não pode estar vazio.'
    )
  }
  campos.autor = dados.autor.trim()
}

if (Object.prototype.hasOwnProperty.call(dados, 'disponivel')) {
  if (typeof dados.disponivel !== 'boolean') {
    throw new ErroDeValidacao(
      'Disponivel deve ser um valor booleano.'
    )
  }

  campos.disponivel = dados.disponivel
}

if (Object.keys(campos).length === 0) {
  throw new ErroDeValidacao(
    'informe titulo, autor ou disponivel.')
  }

  const existe = await model.atualizar(id, campos)
if (!existe) {
  throw new ErroDeNaoEncontrado('Livro não encontrado.')
}

return buscarPorId(id)
}

export async function removerLivro(id) {
  const removido = await model.remover(id)
  if (!removido) {
    throw new ErroDeNaoEncontrado('Livro não encontrado.')
  }
}