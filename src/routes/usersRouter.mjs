import { Router } from "express";
import { usersControllers, userIdControllers } from "../controllers/usersController.mjs";
import { authenticateUser } from "../middlewares/autMid.mjs";
import { validateUser, validateNumericId } from "../middlewares/validation.mjs";

const router = Router();
const { getUsers, createUser } = usersControllers;
const { getUserId, putUserId, deleteUserId } = userIdControllers;
const { validateCreateUser, validateUpdateUser } = validateUser;

router.route('/')
    .get(authenticateUser, getUsers)
    .post(authenticateUser, validateCreateUser, createUser);

router.route('/:userID')
    .all(authenticateUser, validateNumericId('userID'))
    .get(getUserId)
    .put(validateUpdateUser, putUserId)
    .delete(deleteUserId);

export default router;
