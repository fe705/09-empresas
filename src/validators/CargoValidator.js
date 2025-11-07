const yup = require('yup');

const cargoCreateSchema = yup.object().shape({
  nome: yup
    .string()
    .required('O nome do cargo é obrigatório'),
  descricao: yup
    .string()
    .required('A descrição é obrigatória'),
  salario: yup
    .number()
    .required('O salário é obrigatório')
    .min(1518, 'O salário mínimo permitido é R$ 1.518,00')
});

const cargoUpdateSchema = yup.object().shape({
  nome: yup.string(),
  descricao: yup.string(),
  salario: yup
    .number()
    .min(1518, 'O salário mínimo permitido é R$ 1.518,00')
});

module.exports = { cargoCreateSchema, cargoUpdateSchema };