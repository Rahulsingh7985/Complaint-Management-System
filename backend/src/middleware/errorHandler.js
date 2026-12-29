module.exports = (err, req, res, next) => {
  const badInput = ['ValidationError', 'CastError', 'MulterError'].includes(err.name);
  const status = err.status || (badInput ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
};
