const router = require('express').Router();
const auth = require('../middleware/auth');


router.use(auth);

const {
    insertLeave,
    getLeaves,
    updateLeaveDecision,
} = require ('../controllers/leavesController')

router.get('/', getLeaves)
router.post('/insertLeave', insertLeave)
router.patch('/:id/decision', updateLeaveDecision)


module.exports = router



