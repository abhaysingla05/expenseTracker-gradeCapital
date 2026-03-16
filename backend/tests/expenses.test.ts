import { describe, it, expect, beforeAll, beforeEach, jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import expensesRouter from "../src/routes/expenses";
import { initializeDatabase } from "../src/database/expenses.repo";
import * as aiService from "../src/services/ai";

jest.mock("../src/services/ai");

const app = express();
app.use(express.json());
app.use("/api/expenses", expensesRouter);

describe("Expenses API", () => {
    beforeAll(() => {
        initializeDatabase();
    });

    beforeEach(() => {
        jest.resetAllMocks();
    });

    let createdExpenseId: number;

    it("POST /api/expenses - should fail if input is empty", async () => {
        const res = await request(app).post("/api/expenses").send({ input: "" });
        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
    });

    it("POST /api/expenses - should succeed with mocked AI response", async () => {
        (aiService.parseExpense as any).mockResolvedValue({
            success: true,
            data: {
                amount: 850,
                currency: "INR",
                category: "Food & Dining",
                description: "Lunch at Taj",
                merchant: "Taj",
            },
        });

        const res = await request(app)
            .post("/api/expenses")
            .send({ input: "Spent 850 on lunch at Taj" });

        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.expense.amount).toBe(850);
        expect(res.body.expense.category).toBe("Food & Dining");

        createdExpenseId = res.body.expense.id;
    });

    it("GET /api/expenses - should return list of expenses", async () => {
        const res = await request(app).get("/api/expenses");
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.expenses.length).toBeGreaterThan(0);
        expect(res.body.expenses[0].id).toBe(createdExpenseId);
    });

    it("PUT /api/expenses/:id - should update expense amount and description", async () => {
        const res = await request(app)
            .put(`/api/expenses/${createdExpenseId}`)
            .send({ amount: 999, description: "Dinner at Taj" });
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.expense.amount).toBe(999);
        expect(res.body.expense.description).toBe("Dinner at Taj");
    });

    it("PUT /api/expenses/:id - should return 404 for non-existent expense", async () => {
        const res = await request(app)
            .put("/api/expenses/9999")
            .send({ amount: 100 });
        expect(res.status).toBe(404);
        expect(res.body.success).toBe(false);
    });

    it("DELETE /api/expenses/:id - should delete an expense", async () => {
        const res = await request(app).delete(`/api/expenses/${createdExpenseId}`);
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);

        const checkRes = await request(app).get("/api/expenses");
        expect(checkRes.body.expenses.find((e: any) => e.id === createdExpenseId)).toBeUndefined();
    });

    it("DELETE /api/expenses/:id - should return 404 for non-existent expense", async () => {
        const res = await request(app).delete("/api/expenses/9999");
        expect(res.status).toBe(404);
        expect(res.body.success).toBe(false);
    });
});
