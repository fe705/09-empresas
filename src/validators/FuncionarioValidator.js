const yup = require('yup');
const mongoose = require('mongoose');

const funcionarioCreateSchema = yup.object().shape({
  nome: yup
    .string()
    .required('O nome é obrigatório'),

  cpf: yup
    .string()
    .required('O CPF é obrigatório')
    .matches(/^\d{11}$/, 'O CPF deve conter 11 dígitos numéricos'),

  email: yup
    .string()
    .required('O e-mail é obrigatório')
    .email('Formato de e-mail inválido'),

  telefone: yup
    .string()
    .required('O telefone é obrigatório'),

  dataContratacao: yup
    .date()
    .required('A data de contratação é obrigatória'),

  dataNascimento: yup
    .date()
    .required('A data de nascimento é obrigatória'),

  genero: yup
    .string()
    .required('O gênero é obrigatório'),

  endereco: yup.object().shape({
    cep: yup.string(),
    logradouro: yup.string(),
    numero: yup.string(),
    complemento: yup.string(),
    bairro: yup.string(),
    cidade: yup.string(),
    uf: yup.string().length(2, 'UF deve conter 2 caracteres')
  }),

  cargo: yup
    .string()
    .required('O cargo é obrigatório')
    .test('is-valid-id', 'ID de cargo inválido', (value) => mongoose.Types.ObjectId.isValid(value)),

  departamento: yup
    .string()
    .required('O departamento é obrigatório')
    .test('is-valid-id', 'ID de departamento inválido', (value) => mongoose.Types.ObjectId.isValid(value))
});

const funcionarioUpdateSchema = yup.object().shape({
  nome: yup.string(),
  cpf: yup.string().matches(/^\d{11}$/, 'O CPF deve conter 11 dígitos numéricos'),
  email: yup.string().email('Formato de e-mail inválido'),
  telefone: yup.string(),
  dataContratacao: yup.date(),
  dataNascimento: yup.date(),
  genero: yup.string(),
  endereco: yup.object().shape({
    cep: yup.string(),
    logradouro: yup.string(),
    numero: yup.string(),
    complemento: yup.string(),
    bairro: yup.string(),
    cidade: yup.string(),
    uf: yup.string().length(2)
  }),
  cargo: yup
    .string()
    .test('is-valid-id', 'ID de cargo inválido', (value) => !value || mongoose.Types.ObjectId.isValid(value)),
  departamento: yup
    .string()
    .test('is-valid-id', 'ID de departamento inválido', (value) => !value || mongoose.Types.ObjectId.isValid(value))
});

module.exports = { funcionarioCreateSchema, funcionarioUpdateSchema };