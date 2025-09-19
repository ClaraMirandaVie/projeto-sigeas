const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  nome: DataTypes.STRING,
  usuario: { type: DataTypes.STRING, unique: true },
  senha: DataTypes.STRING,
  perfil: DataTypes.ENUM('admin', 'professor', 'aluno'),
}, { tableName: 'usuarios', timestamps: false });

const Turma = sequelize.define('Turma', {
  nome: DataTypes.STRING,
}, { tableName: 'turmas', timestamps: false });

const Professor = sequelize.define('Professor', {}, { tableName: 'professores', timestamps: false });
Professor.belongsTo(Usuario, { foreignKey: 'usuario_id' });

const ProfessorTurma = sequelize.define('ProfessorTurma', {}, { tableName: 'professor_turma', timestamps: false });
ProfessorTurma.belongsTo(Professor, { foreignKey: 'professor_id' });
ProfessorTurma.belongsTo(Turma, { foreignKey: 'turma_id' });

const Aluno = sequelize.define('Aluno', {}, { tableName: 'alunos', timestamps: false });
Aluno.belongsTo(Usuario, { foreignKey: 'usuario_id' });

const Matricula = sequelize.define('Matricula', {}, { tableName: 'matriculas', timestamps: false });
Matricula.belongsTo(Aluno, { foreignKey: 'aluno_id' });
Matricula.belongsTo(Turma, { foreignKey: 'turma_id' });

const Chamada = sequelize.define('Chamada', {
  data: DataTypes.DATEONLY,
  presente: DataTypes.BOOLEAN,
}, { tableName: 'chamadas', timestamps: false });
Chamada.belongsTo(Matricula, { foreignKey: 'matricula_id' });

const Nota = sequelize.define('Nota', {
  avaliacao: DataTypes.STRING,
  nota: DataTypes.DECIMAL(5,2),
}, { tableName: 'notas', timestamps: false });
Nota.belongsTo(Matricula, { foreignKey: 'matricula_id' });

module.exports = { sequelize, Usuario, Turma, Professor, ProfessorTurma, Aluno, Matricula, Chamada, Nota };
