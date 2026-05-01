const express = require("express");
const router = express.Router();
const filaController = require("../controllers/filaController");

router.post("/", filaController.AddInFila);
router.get("/", filaController.getFila);
router.get("/proximo", filaController.getProx);
router.get("/aten", filaController.getAten);

module.exports = router;
