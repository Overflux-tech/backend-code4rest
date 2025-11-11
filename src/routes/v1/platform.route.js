const express = require('express');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');
const catchAsync = require('../../utils/catchAsync');
const { platformController } = require("../../controllers")

const router = express.Router();
router.post('/create-platform', auth(), validate(platformController.createPlatform.validation), catchAsync(platformController.createPlatform.handler));

router.get('/get-all-platform', auth(), catchAsync(platformController.getAllPlatform.handler));

module.exports = router;