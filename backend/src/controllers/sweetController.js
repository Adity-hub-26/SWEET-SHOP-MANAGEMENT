const Sweet = require("../models/Sweet");

exports.addSweet = async (req, res) => {
  const sweet = await Sweet.create(req.body);
  res.json(sweet);
};

exports.getSweets = async (req, res) => {
  const sweets = await Sweet.find();
  res.json(sweets);
};

exports.searchSweets = async (req, res) => {
  const query = req.query;
  const sweets = await Sweet.find(query);
  res.json(sweets);
};

exports.updateSweet = async (req, res) => {
  const sweet = await Sweet.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(sweet);
};

exports.deleteSweet = async (req, res) => {
  await Sweet.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

exports.purchase = async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  if (sweet.quantity <= 0) return res.status(400).json({ msg: "Out of stock" });
  sweet.quantity--;
  await sweet.save();
  res.json(sweet);
};

exports.restock = async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  sweet.quantity += req.body.amount;
  await sweet.save();
  res.json(sweet);
};
