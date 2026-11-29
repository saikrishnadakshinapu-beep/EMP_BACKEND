const router = require('express').Router();
const auth = require('../middleware/auth');


router.use(auth);

const {
    insertLeave,
    getLeaves,
} = require ('../controllers/leavesController')

router.get('/', getLeaves)
router.post('/insertLeave', insertLeave)


module.exports = router




