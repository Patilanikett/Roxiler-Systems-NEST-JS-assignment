const { body, validationResult } = require('express-validator');

const userValidationRules = () => {
  return [
    body('name')
      .isLength({ min: 20, max: 60 })
      .withMessage('Name must be between 20 and 60 characters'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email'),
    body('password')
      .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/)
      .withMessage('Password must be 8-16 characters with at least one uppercase letter and one special character'),
    body('address')
      .isLength({ max: 400 })
      .withMessage('Address must not exceed 400 characters')
  ];
};

const storeValidationRules = () => {
  return [
    body('name')
      .notEmpty()
      .withMessage('Store name is required'),
    body('email')
      .isEmail()
      .withMessage('Please provide a valid email'),
    body('address')
      .isLength({ max: 400 })
      .withMessage('Address must not exceed 400 characters')
  ];
};

const ratingValidationRules = () => {
  return [
    body('rating')
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5'),
    body('store_id')
      .isInt()
      .withMessage('Valid store ID is required')
  ];
};

const passwordValidationRules = () => {
  return [
    body('newPassword')
      .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/)
      .withMessage('Password must be 8-16 characters with at least one uppercase letter and one special character')
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  userValidationRules,
  storeValidationRules,
  ratingValidationRules,
  passwordValidationRules,
  validate
};
