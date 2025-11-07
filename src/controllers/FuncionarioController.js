import express from "express";
import Funcionario from "../models/FuncionarioModel.js";
import Cargo from "../models/CargoModel.js";
import Departamento from "../models/DepartamentoModel.js";
import { funcionarioCreateSchema, funcionarioUpdateSchema } from "../validators/FuncionarioValidator.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    await funcionarioCreateSchema.validate(req.body, { abortEarly: false });

    const cargoExiste = await Cargo.findById(req.body.cargo);
    const deptoExiste = await Departamento.findById(req.body.departamento);
    if (!cargoExiste || !deptoExiste)
      return res.status(400).json({ erro: "Cargo ou Departamento inválido" });

    const funcionario = await Funcionario.create(req.body);
    res.status(201).json(funcionario);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

router.get("/", async (req, res) => {
  const funcionarios = await Funcionario.find().populate(["cargo", "departamento"]);
  res.json(funcionarios);
});

router.get("/:id", async (req, res) => {
  try {
    const funcionario = await Funcionario.findById(req.params.id).populate(["cargo", "departamento"]);
    if (!funcionario) return res.status(404).json({ erro: "Funcionário não encontrado" });
    res.json(funcionario);
  } catch {
    res.status(400).json({ erro: "ID inválido" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    await funcionarioUpdateSchema.validate(req.body, { abortEarly: false });
    const atualizado = await Funcionario.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!atualizado) return res.status(404).json({ erro: "Funcionário não encontrado" });
    res.json(atualizado);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

router.delete("/:id", async (req, res) => {
  const deletado = await Funcionario.findByIdAndDelete(req.params.id);
  if (!deletado) return res.status(404).json({ erro: "Funcionário não encontrado" });
  res.json({ mensagem: "Funcionário removido com sucesso" });
});

export default router;