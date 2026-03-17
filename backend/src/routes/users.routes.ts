import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
    listUsers,
    getUser,
    updateUser,
    deleteUser,
    updateUserSchema,
} from '../controllers/users.controller';

const router = Router();

// All user management routes are admin-only
router.use(authenticate, authorize(['ADMIN']));

router.get('/', listUsers);
router.get('/:userId', getUser);
router.patch('/:userId', validate(updateUserSchema), updateUser);
router.delete('/:userId', deleteUser);

export default router;
