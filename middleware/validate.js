import HttpError from "./HttpError.js";

const validate = (schema) => async (req, res, next) => {
  try {
    const result = await schema.safeParse(req.body);

    if (!result.success) {
      console.log(result.error.issues[0].message);

      return next(new HttpError(result.error.issues[0].message, 400));
    }

    req.body = result.data;

    next();
  } catch (error) {
    next(error);
  }
};

export default validate;
