import { z } from "zod";

const registerSchema = z.object({
  name: z
    .string()
    .min(2, { message: "name should be atleast 2 character" })
    .trim(),
  empID: z.string().min(1, { message: "emp id should be greater than 0" }),
  email: z.email({ message: "enter valid email id" }).trim(),
  designation: z.enum(["HR", "Employee", "Manager", "CEO"]).default("Employee"),
  salary: z
    .number()
    .min(1000, { message: "salary should be greater than 1000" }),
  phoneNumber: z.string().regex(/^[6-9]\d{9}$/, {
    message: "please enter valid 10 digit indian number",
  }),
  isActive: z.boolean().default(true),
});

const updateSchema = z.object({
  name: registerSchema.shape.name.optional(),
  empID: registerSchema.shape.empID.optional(),
  email: registerSchema.shape.email.optional(),
  designation: registerSchema.shape.designation.optional(),
  salary: registerSchema.shape.salary.optional(),
  phoneNumber: registerSchema.shape.phoneNumber.optional(),
});

export default { registerSchema, updateSchema };
