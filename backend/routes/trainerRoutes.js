import express from 'express';
import { 
  getAssignedStudents, 
  markAttendance, 
  updateStudentScore 
} from '../controllers/trainerController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('Aptitude Trainer', 'Communication Trainer', 'Technical Trainer', 'Admin'));

router.get('/students', getAssignedStudents);
router.post('/attendance', markAttendance);
router.post('/score', updateStudentScore);

export default router;
