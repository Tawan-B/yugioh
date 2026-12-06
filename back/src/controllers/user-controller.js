const User = require('../models/user-model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const showNotification = (message, type = "success") => {
    setToast({ show: true, message, type });
    
    setTimeout(() => {
        setToast({ show: false, message: "", type: "" });
    }, 3000);
};

const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user._id, 
      name: user.duelistCode,
      avatar: user.avatarUrl
    },
    process.env.JWT_SECRET || 'secret_fallback',
    { expiresIn: '7d' }
  );
};

exports.signup = async (req, res) => {
  console.log("======= NOVA REQUISIÇÃO DE SIGNUP RECEBIDA =======");
  console.log("Dados recebidos do front:", req.body);

  try {
    const { fullName, email, password, duelistCode, avatarUrl } = req.body;

    if (!fullName || !email || !password || !duelistCode) {
      console.log("Erro: Há campos obrigatórios vazios no req.body!");
      return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }

    const userExists = await User.findOne({ $or: [{ email }, { duelistCode }] });
    if (userExists) {
      console.log("Erro: Usuário ou Código de Duelista já existe no banco.");
      return res.status(400).json({ error: 'Email ou Código de Duelista já cadastrados.' });
    }

    const newUser = new User({
      fullName,
      email,
      password, 
      duelistCode,
      avatarUrl
    });

    console.log("Tentando salvar o usuário no MongoDB...");
    await newUser.save();
    console.log("Usuário salvo com sucesso no banco!");

    const token = generateToken(newUser);

    res.status(201).json({ 
      message: 'Duelista registrado com sucesso!', 
      token 
    });
  } catch (error) {
    console.log("💥💥💥 ERRO CAPTURADO NO CATCH DO SIGNUP 💥💥💥");
    console.error(error); 
    
    res.status(500).json({ error: 'Erro ao registrar usuário.', details: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Senha incorreta.' });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: 'Login realizado com sucesso!',
      token 
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao realizar login.', details: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).populate('cards');
    
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    res.status(200).json({
      fullName: user.fullName,
      duelistCode: user.duelistCode,
      balance: user.balance,
      avatarUrl: user.avatarUrl,
      cards: user.cards
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar perfil do duelista.', details: error.message });
  }
};