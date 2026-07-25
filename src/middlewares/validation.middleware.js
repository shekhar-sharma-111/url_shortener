const { StatusCodes } = require("http-status-codes");

const ApiError = require("../common/apiError");

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    return next(
      new ApiError(
        StatusCodes.BAD_REQUEST,
        "Validation failed.",
        errors
      )
    );
  }

  req.body = result.data.body;
  req.params = result.data.params;
  req.query = result.data.query;

  next();
};

module.exports = validate;