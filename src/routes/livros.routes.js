import { Router } from 'express';
import * as controller from '../controllers/tarefas.controller.js';

const router = Router();

router.get('/', controller.listar);
router.post('/', controller.cadastrar);
router.get('/:id', controller.buscarPorId);
router.patch('/:id', controller.atualizar);
router.delete('/:id', controller.remover);

export default router;