import express from "express";
import empController from "../controller/emp.controller.js";
import validate from "../middleware/validate.js";
import userSchema from "../validation/registerSchema.js";

const router = express.Router();

router.post(
  "/register",
  validate(userSchema.registerSchema),
  empController.register,
);

router.get("/allEmp", empController.allEmpList);

router.get("/:id", empController.getById);

router.patch("/:id", validate(userSchema.updateSchema), empController.update);

router.delete("/:id", empController.deleteEmp);

export default router;
