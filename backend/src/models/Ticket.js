const { Schema, model } = require('mongoose');

const messageSchema = new Schema({
  text: String,
  date: { type: Date, default: Date.now },
});

const ticketSchema = new Schema({
  owner: { type: Schema.Types.ObjectId, ref: 'users' },
  name: { type: String, required: true },
  content: { type: String, required: true },
  messages: [messageSchema],
  status: { type: Number, enum: [0, 1, 2], default: 0 }, // open, waiting, closed
  img: String,
  date: { type: Date, default: Date.now },
});

module.exports = model('ticket', ticketSchema);
