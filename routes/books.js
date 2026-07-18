// BOOKS.JS/ ROUTES DIRECTORY

import express from 'express';
import * as controll from './../controller/booksController.js'

export const router = express.Router();

router.get('/', controll.getAllBooks)

router.get('/search', controll.bySearch);

router.get('/stats', controll.statistics)

router.post('/', controll.createBook);

router.put('/:id', controll.updateBook);

router.put('/:id/sell', controll.bookSell);

router.put('/:id/restock', controll.restockBook);

router.delete('/:id', controll.deleteId);

router.get('/expensive', controll.largestPrice)

router.get('/cheap', controll.smallestPrice)

router.get('/inventory-value', controll.totalInventory)

router.get('/low-stock', controll.lowStock);

router.get('/:id', controll.byId);