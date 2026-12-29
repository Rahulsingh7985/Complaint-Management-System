const router = require('express').Router();
const tickets = require('../controllers/ticketController');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const wrap = require('../utils/asyncHandler');

router.use(requireAuth);
router.get('/getTicketAll', wrap(tickets.list));
router.post('/filterStatus', wrap(tickets.filterByStatus));
router.post('/addTickets', upload.single('img'), wrap(tickets.create));
router.post('/addMessages', wrap(tickets.addMessage));
router.put('/changeStatus', requireAdmin, wrap(tickets.changeStatus));

module.exports = router;
