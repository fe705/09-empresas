import express from "express";
import Departamento from "../models/DepartamentoModel.js";
import { departamentoCreateSchema, departamentoUpdateSchema } from "../validators/DepartamentoValidator.js";

const router = express.Router();

// Criar
router.post("/", async (req, res) => {
  try {
    await departamentoCreateSchema.validate(req.body, { abortEarly: false });
    const departamento = await Departamento.create(req.body);
    res.status(201).json(departamento);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

// Listar todos
router.get("/", async (req, res) => {
  const departamentos = await Departamento.find();
  res.json(departamentos);
});

// Buscar por ID
router.get("/:id", async (req, res) => {
  try {
    const departamento = await Departamento.findById(req.params.id);
    if (!departamento) return res.status(404).json({ erro: "Departamento não encontrado" });
    res.json(departamento);
  } catch {
    res.status(400).json({ erro: "ID inválido" });
  }
});

// Atualizar
router.put("/:id", async (req, res) => {
  try {
    await departamentoUpdateSchema.validate(req.body, { abortEarly: false });
    const atualizado = await Departamento.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!atualizado) return res.status(404).json({ erro: "Departamento não encontrado" });
    res.json(atualizado);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

// Remover
router.delete("/:id", async (req, res) => {
  const deletado = await Departamento.findByIdAndDelete(req.params.id);
  if (!deletado) return res.status(404).json({ erro: "Departamento não encontrado" });
  res.json({ mensagem: "Departamento removido com sucesso" });
});

export default router;