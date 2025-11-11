
const express = require('express');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');
const catchAsync = require('../../utils/catchAsync');
const { tabController } = require("../../controllers");
const upload = require('../../middlewares/upload');

const router = express.Router();

router.post(
    "/create-tab",
    auth(),
    upload.single("singleImage"),
    validate(tabController.createTab.validation),
    catchAsync(tabController.createTab.handler)
);

router.put(
  '/:id',
  auth(),
  upload.single("singleImage"),
  validate(tabController.updateTab.validation),
  catchAsync(tabController.updateTab.handler)
);

router.get('/get-all-tab', catchAsync(tabController.getAllTab.handler));

router.get('/search', catchAsync(tabController.getSearchTab.handler));
router.get('/:id', auth(), catchAsync(tabController.getTabById.handler));

router.delete('/delete/:_id', auth(), catchAsync(tabController.deleteTab.handler));


module.exports = router;