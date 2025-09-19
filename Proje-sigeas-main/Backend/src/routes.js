const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('./middlewares/authMiddleware');
const { Usuario, Turma, Aluno, Matricula, Chamada } = require('./models');

const router = express.Router();

router.post('/auth/login', async (req, res) => {
  const { usuario, senha } = req.body;
  const user = await Usuario.findOne({ where: { usuario } });
  if (!user) return res.status(401).json({ message: 'Usuário ou senha inválidos' });
  const ok = await bcrypt.compare(senha, user.senha);
  if (!ok) return res.status(401).json({ message: 'Usuário ou senha inválidos' });
  const token = jwt.sign({ id: user.id, perfil: user.perfil }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
  res.json({ token, perfil: user.perfil, nome: user.nome });
});

router.get('/turmas', auth(), async (req, res) => {
  const turmas = await Turma.findAll();
  res.json(turmas);
});

router.post('/turmas', auth('admin'), async (req, res) => {
  const turma = await Turma.create({ nome: req.body.nome });
  res.status(201).json(turma);
});

router.put('/turmas/:id', auth('admin'), async (req, res) => {
  const turma = await Turma.findByPk(req.params.id);
  if (!turma) return res.status(404).json({ message: 'Turma não encontrada' });
  await turma.update({ nome: req.body.nome });
  res.json(turma);
});

router.delete('/turmas/:id', auth('admin'), async (req, res) => {
  const turma = await Turma.findByPk(req.params.id);
  if (!turma) return res.status(404).json({ message: 'Turma não encontrada' });
  await turma.destroy();
  res.status(204).end();
});

router.get('/alunos', auth(), async (req, res) => {
  const alunos = await Aluno.findAll({ include: [Matricula] });
  res.json(alunos);
});

router.post('/chamada', auth('teacher'), async (req, res) => {
  const { matricula_id, data, presente } = req.body;
  const chamada = await Chamada.create({ matricula_id, data, presente });
  res.status(201).json(chamada);
});

router.get('/chamada', auth(), async (req, res) => {
  const chamadas = await Chamada.findAll({ include: [Matricula] });
  res.json(chamadas);
});

module.exports = router;
