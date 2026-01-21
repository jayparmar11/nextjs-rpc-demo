import { z } from 'zod';
import { router, publicProcedure } from '../init';

// Mock Database
let students = [
  { id: 1, name: 'Alice Smith' },
  { id: 2, name: 'Bob Johnson' },
];

export const studentRouter = router({
  // Read all
  getStudents: publicProcedure.query(() => {
    return students;
  }),

  // Create
  addStudent: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(({ input }) => {
      const newStudent = { id: Date.now(), name: input.name };
      students.push(newStudent);
      return newStudent;
    }),

  // Delete
  deleteStudent: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => {
      students = students.filter((s) => s.id !== input.id);
      return { success: true };
    }),
});
