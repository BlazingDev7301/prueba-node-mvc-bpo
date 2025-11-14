const express = require('express');
const controller = require('../controllers/gestion.controller');
const validate = require('../middlewares/validate');
const {
  createGestionSchema,
  updateGestionSchema,
} = require('../validations/gestion.schema');

const router = express.Router();

router.post('/', validate(createGestionSchema), controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.put('/:id', validate(createGestionSchema), controller.update);
router.patch('/:id', validate(updateGestionSchema), controller.updatePartial);
router.delete('/:id', controller.delete);

module.exports = router;
