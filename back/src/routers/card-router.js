const express = require('express');
const router = express.Router();
const cardController = require('../controllers/card-controller');

router.post('/cadastrar', cardController.createCard);

router.get('/aleatorias', cardController.getRandomCards);

router.post('/comprar', cardController.buyCard);

router.post('/reembolsar', cardController.refundCard);

router.post('/criar', cardController.createCard);

module.exports = router;