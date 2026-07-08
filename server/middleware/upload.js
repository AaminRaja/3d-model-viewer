const multer = require('multer');

// We use memory storage: the file is held in a buffer temporarily,
// then we manually stream it to Cloudinary in the route handler.
// (GLB is a binary format, not an image, so Cloudinary's image-focused
// storage helpers don't apply cleanly — we upload it as a "raw" resource.)
const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  const isGlb =
    file.originalname.toLowerCase().endsWith('.glb') ||
    file.mimetype === 'model/gltf-binary' ||
    file.mimetype === 'application/octet-stream';

  if (isGlb) {
    cb(null, true);
  } else {
    cb(new Error('Only .glb files are allowed'), false);
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max — adjust as needed
  },
});

module.exports = upload;
