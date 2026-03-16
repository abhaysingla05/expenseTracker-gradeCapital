import { Router } from "express";
import { z } from "zod";
import { deleteExpenseEntry, getExpensesList, parseAndCreateExpense, updateExpenseEntry } from "../services/expense.service";

const router = Router();

const addSchema = z.object({
  input: z.string().min(1, "input is required"),
});

const updateSchema = z.object({
  amount: z.number().positive().optional(),
  currency: z.string().optional(),
  category: z.string().optional(),
  description: z.string().optional(),
  merchant: z.string().nullable().optional(),
});

router.post("/", async (req, res) => {
  try {
    const validation = addSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ success: false, error: validation.error.issues[0]?.message });
    }

    const result = await parseAndCreateExpense(validation.data.input);
    if (!result.success) {
      return res.status(400).json({ success: false, error: result.error });
    }

    return res.status(201).json({ success: true, expense: result.expense });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to create expense",
    });
  }
});

router.get("/", (_req, res) => {
  try {
    const expenses = getExpensesList();
    return res.status(200).json({ success: true, expenses });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to load expenses",
    });
  }
});

router.put("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, error: "Invalid id" });
    }

    const validation = updateSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ success: false, error: validation.error.issues[0]?.message });
    }

    const updated = updateExpenseEntry(id, validation.data as any);
    if (!updated) {
      return res.status(404).json({ success: false, error: "Expense not found" });
    }

    return res.status(200).json({ success: true, expense: updated });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to update expense",
    });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, error: "Invalid id" });
    }

    const removed = deleteExpenseEntry(id);
    if (!removed) {
      return res.status(404).json({ success: false, error: "Expense not found" });
    }

    return res.status(200).json({ success: true, message: "Expense deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete expense",
    });
  }
});

export default router;
