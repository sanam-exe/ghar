const express = require('express');
const router = express.Router();
const tournamentController = require('../controllers/tournamentController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.get('/', tournamentController.getAll);
router.get('/:id', tournamentController.getById);

// Protected routes
router.post('/', authMiddleware, tournamentController.create);
router.put('/:id', authMiddleware, tournamentController.update);
router.delete('/:id', authMiddleware, tournamentController.delete);
router.get('/creator/my-tournaments', authMiddleware, tournamentController.getByCreator);
router.post('/:id/join', authMiddleware, tournamentController.join);

module.exports = router;
