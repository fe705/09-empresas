const yup = require('yup');
const mongoose = require('mongoose');

const tarefaCreateSchema = yup.object().shape({
  titulo: yup
    .string()
    .required('O título da tarefa é obrigatório'),

  descricao: yup
    .string()
    .required('A descrição é obrigatória'),

  dataInicio: yup
    .date()
    .required('A data de início é obrigatória'),

  dataFim: yup
    .date()
    .required('A data de fim é obrigatória')
    .min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início'),

  responsavel: yup
    .string()
    .required('O responsável é obrigatório')
    .test('is-valid-id', 'ID de funcionário inválido', (value) => mongoose.Types.ObjectId.isValid(value)),

  projeto: yup
    .string()
    .required('O projeto é obrigatório')
    .test('is-valid-id', 'ID de projeto inválido', (value) => mongoose.Types.ObjectId.isValid(value))
});

const tarefaUpdateSchema = yup.object().shape({
  titulo: yup.string(),
  descricao: yup.string(),
  dataInicio: yup.date(),
  dataFim: yup.date().min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início'),
  responsavel: yup
    .string()
    .test('is-valid-id', 'ID de funcionário inválido', (value) => !value || mongoose.Types.ObjectId.isValid(value)),
  projeto: yup
    .string()
    .test('is-valid-id', 'ID de projeto inválido', (value) => !value || mongoose.Types.ObjectId.isValid(value))
});

module.exports = { tarefaCreateSchema, tarefaUpdateSchema };