const Ticket = require('../models/Ticket');

// Admins see every ticket, users only their own
const scope = (user) => (user.role === 1 ? {} : { owner: user._id });

exports.list = async (req, res) => {
  res.json(await Ticket.find(scope(req.user)));
};

exports.filterByStatus = async (req, res) => {
  res.json(await Ticket.find({ ...scope(req.user), status: Number(req.body.status) }));
};

exports.create = async (req, res) => {
  const { name, content, messages } = req.body;
  await Ticket.create({
    owner: req.user._id,
    name,
    content,
    messages: messages ? [{ text: messages }] : [],
    img: req.file?.filename,
  });
  res.status(201).json({ status: 201 });
};

exports.addMessage = async (req, res) => {
  const { id, messages } = req.body;
  if (!messages) return res.status(400).json({ error: 'Message is required' });
  const ticket = await Ticket.findOneAndUpdate(
    { _id: id, ...scope(req.user) },
    { $push: { messages: { text: messages } } },
    { new: true, runValidators: true }
  );
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
  res.json(ticket);
};

exports.changeStatus = async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(
    req.body.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
  res.json(ticket);
};
