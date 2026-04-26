const UserModel = require('../../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'secretkey123';

const userController = {
  getUsers(req, res) {
    UserModel.getAll((err, results) => {
      if (err) return res.status(500).json({ message: 'Gagal mengambil data' });
      res.json(results);
    });
  },

  createUser(req, res) {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }

    const hashedPassword = bcrypt.hashSync(password, 8);

    UserModel.create({ name, email, phone, password: hashedPassword }, (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal menambah user' });
      res.json({ message: 'User berhasil ditambahkan' });
    });
  },

  updateUser(req, res) {
    const { name, email, phone } = req.body;
    const id = req.params.id;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }

    UserModel.update(id, { name, email, phone }, (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal update user' });
      res.json({ message: 'User berhasil diupdate' });
    });
  },

  deleteUser(req, res) {
    const id = req.params.id;

    UserModel.delete(id, (err, result) => {
      if (err) return res.status(500).json({ message: 'Gagal menghapus user' });
      res.json({ message: 'User berhasil dihapus' });
    });
  },

  loginUser(req, res) {
    const { email, password } = req.body;

    UserModel.findByEmail(email, (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (results.length === 0) return res.status(401).json({ message: 'Email tidak ditemukan' });

      const user = results[0];
      const isValid = bcrypt.compareSync(password, user.password);

      if (!isValid) return res.status(401).json({ message: 'Password salah' });

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

      res.json({ message: 'Login berhasil', token });
    });
  }
};

module.exports = userController;