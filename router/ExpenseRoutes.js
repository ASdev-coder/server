const express = require('express')
const ExpenseController = require('../controllers/ExpenseController')
const router = express.Router()

router.get('/expenses', ExpenseController.all)
router.post("/expenses", ExpenseController.create);
router.get("/expenses/:id", ExpenseController.getById);
router.put("/expenses/:id", ExpenseController.update);
router.delete("/expenses/:id", ExpenseController.remove);

module.exports = router