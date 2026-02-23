

const express = require('express');
const router = express.Router();
// Importiamo il controller
const postController = require('../controllers/postController.js');

// Colleghiamo le rotte alle funzioni del controller
router.get('/', postController.index);
router.get('/:id', postController.show);
router.delete('/:id', postController.destroy);

module.exports = router;



