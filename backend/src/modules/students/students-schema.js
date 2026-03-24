export const getStudentsQuerySchema = z.object({
  name: z.string().trim().optional(),
  className: z.string().trim().optional(),
  section: z.string().trim().optional(),
  roll: z.coerce.number().int().positive().optional(),
});

export const studentIdParamSchema = z.object({
  id: z.coerce
    .number()
    .int()
    .positive({ message: "Student ID must be a positive integer" }),
});

export const addStudentBodySchema = z.object({
  basicDetails: z.object({
    name: z.string().trim().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
  }),
  profileDetails: z
    .object({
      phone: z.string().trim().optional(),
      gender: z.enum(["male", "female", "other"]).optional(),
      dob: z.string().optional(),
      className: z.string().trim().optional(),
      section: z.string().trim().optional(),
      roll: z.coerce.number().int().positive().optional(),
      fatherName: z.string().trim().optional(),
      fatherPhone: z.string().trim().optional(),
      motherName: z.string().trim().optional(),
      motherPhone: z.string().trim().optional(),
      guardianName: z.string().trim().optional(),
      guardianPhone: z.string().trim().optional(),
      relationOfGuardian: z.string().trim().optional(),
      currentAddress: z.string().trim().optional(),
      permanentAddress: z.string().trim().optional(),
      admissionDate: z.string().optional(),
    })
    .optional(),
});

export const updateStudentBodySchema = addStudentBodySchema;

export const studentStatusBodySchema = z.object({
  status: z.boolean({ required_error: "Status (boolean) is required" }),
});
