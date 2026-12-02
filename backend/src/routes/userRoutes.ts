import express from 'express';
import { getUser } from '../controllers/userController';
import { getUserValidation } from '../validations/userValidations';
import { validateRequest } from '../middlewares/errorHandler';

const userRouter = express.Router();
userRouter.get('/:id', getUserValidation, validateRequest, getUser);
export default userRouter;