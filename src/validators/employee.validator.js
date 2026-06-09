const Joi = require("joi");

const employeeSchema = Joi.object({
  user_id: Joi.number().integer().required(),

  department_id: Joi.number().integer().required(),

  designation: Joi.string()
    .min(2)
    .max(100)
    .required(),

  salary: Joi.number().positive().required(),

  joining_date: Joi.date().required(),
});

module.exports = {
  employeeSchema,
};