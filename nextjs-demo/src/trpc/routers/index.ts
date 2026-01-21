import { router } from '../init';
import { studentRouter } from './student';
import { authRouter } from './auth';

export const appRouter = router({
  auth: authRouter,      // Accessible via trpc.auth
  student: studentRouter, // Accessible via trpc.student
});

export type AppRouter = typeof appRouter;