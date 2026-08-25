const { Router } = require('express');
const taskController = require('../controllers/taskController');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validate');
const {
  createTaskValidator,
  updateTaskValidator,
  idParamValidator,
  listTasksValidator,
} = require('../validators/taskValidators');

const router = Router();

router.use(authMiddleware);

router.post('/', createTaskValidator, validate, taskController.create);
router.get('/', listTasksValidator, validate, taskController.list);
router.get('/:id', idParamValidator, validate, taskController.getOne);
router.patch('/:id', updateTaskValidator, validate, taskController.update);
router.delete('/:id', idParamValidator, validate, taskController.remove);

module.exports = router;
