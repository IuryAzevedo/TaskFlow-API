const { Router } = require('express');
const projectController = require('../controllers/projectController');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validate');
const {
  createProjectValidator,
  idParamValidator,
} = require('../validators/projectValidators');

const router = Router();

router.use(authMiddleware);

router.post('/', createProjectValidator, validate, projectController.create);
router.get('/', projectController.list);
router.get('/:id', idParamValidator, validate, projectController.getOne);
router.delete('/:id', idParamValidator, validate, projectController.remove);

module.exports = router;
