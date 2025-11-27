const express = require('express');
const { addGuest, updateGuest, deleteGuest } = require('../controller/guestController');

const routes = express.Router()


routes.post('/',addGuest);
routes.put('/:id',updateGuest);
routes.delete('/:id',deleteGuest);

module.exports = routes;