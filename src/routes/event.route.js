import { Router } from 'express';
import { passportCall } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';
import { getAllEvent, createEvent, updateEvent } from '../controllers/event.controller.js';

const router = Router();

router.get("/", getAllEvent);

router.post('/', 
    passportCall('current'), 
    authorizeRoles('organizer', 'admin'), 
    createEvent
);

router.put('/:id', 
    passportCall('current'), 
    authorizeRoles('organizer', 'admin'), 
    updateEvent
);

export default router;