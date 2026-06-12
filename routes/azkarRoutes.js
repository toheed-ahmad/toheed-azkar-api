const express = require('express');

const router = express.Router();

const controller =
require('../controllers/azkarController');

router.get('/', controller.getAll);

router.get('/:id', controller.getChapter);

router.post('/', controller.addChapter);

router.put('/:id', controller.updateChapter);

router.delete('/:id', controller.deleteChapter);

module.exports = router;