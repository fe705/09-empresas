import express from "express";
import Cargo from "../models/CargoModel.js";
import { cargoCreateSchema, cargoUpdateSchema } from "../validators/CargoValidator.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    await cargoCreateSchema.validate(req.body, { abortEarly: false });
    const cargo = await Cargo.create(req.body);
    res.status(201).json(cargo);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

router.get("/", async (req, res) => {
  const cargos = await Cargo.find();
  res.json(cargos);
});

router.get("/:id", async (req, res) => {
  try {
    const cargo = await Cargo.findById(req.params.id);
    if (!cargo) return res.status(404).json({ erro: "Cargo não encontrado" });
    res.json(cargo);
  } catch {
    res.status(400).json({ erro: "ID inválido" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    await cargoUpdateSchema.validate(req.body, { abortEarly: false });
    const atualizado = await Cargo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!atualizado) return res.status(404).json({ erro: "Cargo não encontrado" });
    res.json(atualizado);
  } catch (err) {
    res.status(400).json({ erro: err.errors || err.message });
  }
});

router.delete("/:id", async (req, res) => {
  const deletado = await Cargo.findByIdAndDelete(req.params.id);
  if (!deletado) return res.status(404).json({ erro: "Cargo não encontrado" });
  res.json({ mensagem: "Cargo removido com sucesso" });
});

export default router;