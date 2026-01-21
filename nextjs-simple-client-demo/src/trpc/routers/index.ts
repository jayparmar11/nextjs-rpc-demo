import { router } from '../init';
// import { studentRouter } from './student';
// import { authRouter } from './auth';

export const appRouter = router({
  // auth: authRouter,      
  // student: studentRouter,
});

export type AppRouter = typeof appRouter;
