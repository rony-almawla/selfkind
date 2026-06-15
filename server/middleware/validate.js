import { validationResult } from 'express-validator'

/** Runs after express-validator chains; returns 422 with field errors. */
export function validate(req, res, next) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: errors.array()[0].msg,
      errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
    })
  }
  next()
}
