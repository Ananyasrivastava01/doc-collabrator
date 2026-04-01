import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { DocumentController } from '../controllers/document.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// Users
router.get('/users', UserController.getAllUsers);

// Documents
router.post('/documents', DocumentController.create);
router.get('/documents', DocumentController.findAll);
router.get('/documents/:id', DocumentController.findOne);
router.put('/documents/:id', DocumentController.update);
router.post('/documents/upload', upload.single('file'), DocumentController.uploadFile);
router.post('/documents/:id/share', DocumentController.share);

export default router;
