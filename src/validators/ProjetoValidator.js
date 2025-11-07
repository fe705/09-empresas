const yup = require('yup');

const projetoCreateSchema = yup.object().shape({
  nome: yup
    .string()
    .required('O nome do projeto é obrigatório'),

  descricao: yup
    .string()
    .required('A descrição é obrigatória'),

  dataInicio: yup
    .date()
    .required('A data de início é obrigatória'),

  dataFim: yup
    .date()
    .required('A data de fim é obrigatória')
    .min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início')
});

const projetoUpdateSchema = yup.object().shape({
  nome: yup.string(),
  descricao: yup.string(),
  dataInicio: yup.date(),
  dataFim: yup
    .date()
    .min(yup.ref('dataInicio'), 'A data de fim deve ser posterior à data de início')
});

module.exports = { projetoCreateSchema, projetoUpdateSchema };