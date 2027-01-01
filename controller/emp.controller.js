import HttpError from "../middleware/HttpError.js";
import empModel from "../model/emp.model.js";

const register = async (req, res, next) => {
  try {
    const { name, email, designation, salary, phoneNumber } = req.body;

    const newEmployee = new empModel({
      name,
      empID: new Date().getTime(),
      email,
      designation,
      salary,
      phoneNumber,
    });

    await newEmployee.save();

    res.status(201).json({
      success: true,
      message: "employee added successfully",
      newEmployee,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const allEmpList = async (req, res, next) => {
  try {
    const employee = await empModel.find({});

    if (employee.length === 0) {
      return next(new HttpError("no employee data found", 404));
    }

    res.status(200).json({
      success: true,
      message: "employee data fetched successfully",
      employee,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const getById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const emp = await empModel.findById(id);

    if (!emp) {
      return next(new HttpError("emp data not found with this id", 400));
    }

    res
      .status(200)
      .json({ success: true, message: "emp data found with this id", emp });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const update = async (req, res, next) => {
  try {
    const id = req.params.id;

    const updateEmp = await empModel.findById(id);

    if (!updateEmp) {
      return next(new HttpError("emp not found with this id", 400));
    }

    const updates = Object.keys(req.body);

    const allowedFields = ["name", "designation", "salary"];

    const isValidUpdate = updates.every((u) => allowedFields.includes(u));

    if (!isValidUpdate) {
      return next(new HttpError("only allow field can be update", 400));
    }

    updates.forEach((update) => {
      updateEmp[update] = req.body[update];
    });

    await updateEmp.save();

    res.status(200).json({ success: true, message: "emp updated", updateEmp });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

const deleteEmp = async (req, res, next) => {
  try {
    const id = req.params.id;

    const empDelete = await empModel.findByIdAndDelete(id);

    if (!empDelete) {
      return next(new HttpError("failed to delete employee", 404));
    }

    res.status(200).json({ success: true, message: "employee deleted" });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default { register, allEmpList, getById, update, deleteEmp };
