import express from 'express'
import livrosRoutes from './routes/livros.routes.js';
import {
  tratarErros,
  tratarRotaNaoEncontrada
} from './middlewares/erros.middleware.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API da biblioteca escolar' });
});

app.use('/livros', livrosRoutes);

app.use(tratarRotaNaoEncontrada);
app.use(tratarErros)

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

export default app;