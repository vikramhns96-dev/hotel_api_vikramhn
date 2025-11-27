const express = require('express');
const { addRoom, updateRoom, deleteRoom } = require('../controller/roomController');


const routes = express.Router()


routes.post('/',addRoom);
routes.put('/:id',updateRoom);
routes.delete('/:id',deleteRoom);

module.exports = routes;