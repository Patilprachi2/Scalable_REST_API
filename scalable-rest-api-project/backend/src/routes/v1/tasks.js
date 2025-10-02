const express = require('express');
const { body, param, validationResult } = require('express-validator');
const router = express.Router();
const auth = require('../../middleware/auth');
const controller = require('../../controllers/tasksController');

router.post('/', auth, [ body('title').isLength({ min: 1 }) ], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  controller.create(req, res, next);
});

router.get('/', auth, controller.list);

router.get('/:id', auth, [ param('id').isUUID() ], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  controller.get(req, res, next);
});

router.put('/:id', auth, [ param('id').isUUID(), body('title').optional().isLength({ min: 1 }) ], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  controller.update(req, res, next);
});

router.delete('/:id', auth, [ param('id').isUUID() ], controller.remove);

module.exports = router;
