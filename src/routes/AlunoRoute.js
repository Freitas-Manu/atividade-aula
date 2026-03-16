import express from 'express';
import * as controller from '../controllers/AlunoController.js';

const router = express.Router();

router.post('/aluno', controller.criar);
router.get('/aluno', controller.buscarTodos);
router.get('/aluno/:id', controller.buscarPorId);
router.put('/aluno/:id', controller.atualizar);
router.delete('/aluno/:id', controller.deletar);

export default router;
