const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

const types = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif', 'image/webp': '.webp' };
const uploadDir = path.join(__dirname, '../../uploads');

module.exports = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + types[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    types[file.mimetype]
      ? cb(null, true)
      : cb(Object.assign(new Error('Only JPG, PNG, GIF or WEBP images'), { status: 400 })),
});
module.exports.uploadDir = uploadDir;
