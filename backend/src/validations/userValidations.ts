import { param } from "express-validator"; 

export const getUserValidation = [param('id', 'Invalid user ID').isMongoId(),];