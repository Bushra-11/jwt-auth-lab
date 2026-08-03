const router = require("express").Router();
const entryController = require('../controllers/entries.controllers')
const verifyToken = require("../middleware/verifyToken");


router.post('/', verifyToken,entryController.createEntry)
router.get('/', entryController.getAllPublicEntries)
router.get('/my-entries', verifyToken, entryController.myEntries)
router.delete('/:id', verifyToken, entryController.deleteEntry)
router.put('/:id', verifyToken, entryController.updateEntry)

module.exports = router;
