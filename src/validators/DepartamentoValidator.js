const yup = require('yup');

const departamentoCreateSchema = yup.object().shape({
  nome: yup
    .string()
    .required('O nome do departamento é obrigatório'),
  descricao: yup
    .string()
    .required('A descrição é obrigatória')
});

const departamentoUpdateSchema = yup.object().shape({
  nome: yup.string(),
  descricao: yup.string()
});

module.exports = { departamentoCreateSchema, departamentoUpdateSchema };