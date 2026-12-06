const Card = require('../models/card-model');
const User = require('../models/user-model');


exports.createCard = async (req, res) => {
  try {
    const { name, type, description, atk, def, price, imageUrl } = req.body;

    if (!name || !type || !price || !imageUrl) {
      return res.status(400).json({ error: 'Name, Type, Price, and Image URL are required.' });
    }

    const newCard = new Card({
      name,
      type,
      description: description || '',
      atk: type === 'Monster' ? parseInt(atk) || 0 : undefined,
      def: type === 'Monster' ? parseInt(def) || 0 : undefined,
      price: parseInt(price),
      imageUrl
    });

    await newCard.save();

    res.status(201).json({ 
      message: 'Card created successfully!', 
      card: newCard 
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating card.', details: error.message });
  }
};

exports.getRandomCards = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 8;
    const cards = await Card.aggregate([{ $sample: { size: limit } }]);

    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar cartas aleatórias.', details: error.message });
  }
};

exports.buyCard = async (req, res) => {
  try {
    const { userId, cardId } = req.body;

    const user = await User.findById(userId);
    const card = await Card.findById(cardId);

    if (!user || !card) {
      return res.status(404).json({ error: 'Usuário ou Carta não encontrados.' });
    }

    if (user.balance < card.price) {
      return res.status(400).json({ error: 'Saldo insuficiente para comprar esta carta.' });
    }

    user.balance -= card.price;
    user.cards.push(card._id);

    await user.save();

    res.status(200).json({ 
      message: `Carta "${card.name}" comprada com sucesso!`, 
      newBalance: user.balance 
    });
  } catch (error) {
  console.log("ERRO NA ROTA DE COMPRA:");
  console.error(error);
  res.status(500).json({ error: "Erro ao comprar carta.", details: error.message });
}
};

exports.refundCard = async (req, res) => {
  try {
    const { userId, cardId } = req.body;

    const user = await User.findById(userId);
    const card = await Card.findById(cardId);

    if (!user || !card) {
      return res.status(404).json({ error: 'Usuário ou Carta não encontrados.' });
    }

    const cardIndex = user.cards.indexOf(cardId);
    if (cardIndex === -1) {
      return res.status(400).json({ error: 'Você não possui esta carta para reembolsar.' });
    }

    user.balance += card.price;
    user.cards.splice(cardIndex, 1);

    await user.save();

    res.status(200).json({ 
      message: `Carta "${card.name}" reembolsada com sucesso!`, 
      newBalance: user.balance 
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao processar o reembolso.', details: error.message });
  }
};