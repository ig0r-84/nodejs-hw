import { Router } from 'express';

import {
  getAllNotes,
  getNoteById,
  createNote,
  deleteNote,
  updateNote,
} from '../controllers/notesController.js';
import { celebrate } from 'celebrate';
import {
  createNoteSchema,
  getAllNotesSchema,
  noteIdSchema,
  updateNoteSchema,
} from '../validations/notesValidation.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

// middleware authenticate підключення
router.use('/notes', authenticate);
// GET /notes — отримати всі нотатки
router.get('/notes', celebrate(getAllNotesSchema), getAllNotes);

// GET /notes/:noteId — отримати одну нотатку
router.get('/notes/:noteId', celebrate(noteIdSchema), getNoteById);

// POST /notes — створити нотатку
router.post('/notes', celebrate(createNoteSchema), createNote);

// DELETE /notes/:noteId — видалити нотатку
router.delete('/notes/:noteId', celebrate(noteIdSchema), deleteNote);

// PATCH /notes/:noteId — оновити нотатку
router.patch('/notes/:noteId', celebrate(updateNoteSchema), updateNote);

export default router;
