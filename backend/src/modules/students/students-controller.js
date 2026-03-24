const asyncHandler = require("express-async-handler");
const { z } = require("zod");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");
const {
  getStudentsQuerySchema,
  studentIdParamSchema,
  addStudentBodySchema,
  updateStudentBodySchema,
  studentStatusBodySchema,
} = require("./students-schema");
const {
  validate,
  sendValidationError,
  buildSuccessResponse,
} = require("../../utils/validation");

const extractStudentId = (params) => Number(params.id);

const extractListFilters = (query) => ({
  name: query.name,
  className: query.className,
  section: query.section,
  roll: query.roll,
});

const extractStatusPayload = ({ params, body, user }) => ({
  userId: Number(params.id),
  reviewerId: user?.id,
  status: body.status,
});

const extractAddPayload = (body) => body;

const extractUpdatePayload = (params, body) => ({
  id: Number(params.id),
  ...body,
});

/**
 * GET /students
 * Returns a filtered list of students.
 */
const handleGetAllStudents = asyncHandler(async (req, res) => {
  const { data: query, error } = validate(getStudentsQuerySchema, req.query);
  if (error) return sendValidationError(res, error);

  const filters = extractListFilters(query);
  const students = await getAllStudents(filters);

  return res.status(200).json(
    buildSuccessResponse({
      message: "Students retrieved successfully",
      data: students,
    }),
  );
});

/**
 * GET /students/:id
 * Returns full detail for a single student.
 */
const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { data: params, error } = validate(studentIdParamSchema, req.params);
  if (error) return sendValidationError(res, error);

  const id = extractStudentId(params);
  const student = await getStudentDetail(id);

  return res.status(200).json(
    buildSuccessResponse({
      message: "Student retrieved successfully",
      data: student,
    }),
  );
});

/**
 * POST /students
 * Creates a new student and dispatches a verification email.
 */
const handleAddStudent = asyncHandler(async (req, res) => {
  const { data: body, error } = validate(addStudentBodySchema, req.body);
  if (error) return sendValidationError(res, error);

  const payload = extractAddPayload(body);
  const result = await addNewStudent(payload);

  return res
    .status(201)
    .json(buildSuccessResponse({ message: result.message }));
});

/**
 * PUT /students/:id
 * Updates an existing student's basic and profile details.
 */
const handleUpdateStudent = asyncHandler(async (req, res) => {
  const { data: params, error: paramError } = validate(
    studentIdParamSchema,
    req.params,
  );
  if (paramError) return sendValidationError(res, paramError);

  const { data: body, error: bodyError } = validate(
    updateStudentBodySchema,
    req.body,
  );
  if (bodyError) return sendValidationError(res, bodyError);

  const payload = extractUpdatePayload(params, body);
  const result = await updateStudent(payload);

  return res
    .status(200)
    .json(buildSuccessResponse({ message: result.message }));
});

/**
 * POST /students/:id/status
 * Enables or disables a student's system access.
 */
const handleStudentStatus = asyncHandler(async (req, res) => {
  const { data: params, error: paramError } = validate(
    studentIdParamSchema,
    req.params,
  );
  if (paramError) return sendValidationError(res, paramError);

  const { data: body, error: bodyError } = validate(
    studentStatusBodySchema,
    req.body,
  );
  if (bodyError) return sendValidationError(res, bodyError);

  const statusPayload = extractStatusPayload({ params, body, user: req.user });
  const result = await setStudentStatus(statusPayload);

  return res
    .status(200)
    .json(buildSuccessResponse({ message: result.message }));
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleUpdateStudent,
  handleStudentStatus,
};
