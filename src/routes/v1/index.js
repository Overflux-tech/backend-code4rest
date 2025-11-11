const express = require('express');
const authRoute = require('./auth.route');
const holidayRoute = require('./holiday.route');
const categoryRoute = require('./category.route');
const platformRoute = require('./platform.route');
const tabRoute = require('./tab.route');

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute,
  },
  {
    path: '/holiday', 
    route: holidayRoute,
  },
  {
    path: '/category', 
    route: categoryRoute,
  },
  {
    path: '/platform',
    route: platformRoute
  },
  {
    path: '/tab',
    route: tabRoute
  }
];


defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

module.exports = router;
