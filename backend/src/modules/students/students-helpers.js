/**
 * Validate data against a Zod schema.
 * Returns { data } on success or { error } on failure.
 */
export const validate = (schema, data) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    return { error: result.error.errors };
  }
  return { data: result.data };
};

/**
 * Build a uniform success response envelope.
 */
export const buildSuccessResponse = ({
  message = "Success",
  data = null,
} = {}) => ({
  success: true,
  message,
  ...(data !== null && { data }),
});

/**
 * Build a uniform validation-error response envelope.
 */
export const buildValidationErrorResponse = (errors) => ({
  success: false,
  message: "Validation failed",
  errors,
});

/**
 * Send a 400 Validation-Error response.
 */
export const sendValidationError = (res, errors) =>
  res.status(400).json(buildValidationErrorResponse(errors));
