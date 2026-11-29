const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  createEmployee,
  getEmployees,
  autocompleteEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
 
router.use(auth);

router.post('/', createEmployee);
router.post('/autocomplete', autocompleteEmployees);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById); 
router.put('/updEmp', updateEmployee);
router.delete('/dltEmp', deleteEmployee);

module.exports = router;
