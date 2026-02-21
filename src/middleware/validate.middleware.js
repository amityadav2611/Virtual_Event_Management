// const ApiError = require("../utils/ApiError");

// module.exports = (schema) => (req, res, next) => {
//   const { error } = schema.validate(req.body);

//   if (error) {
//     throw new ApiError(400, error.details[0].message);
//   }

//   next();
// };



const ApiError = require("../errors/error.helper");

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
      return next(new ApiError(400, error.details[0].message));
    }

    next();
  };
};

module.exports = validate;