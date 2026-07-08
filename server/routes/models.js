const express = require('express');
const router = express.Router();
const Model = require('../models/Model');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');
const requireAdmin = require('../middleware/auth');

// Helper: upload a buffer to Cloudinary as a raw resource
function uploadBufferToCloudinary(buffer, filename) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw', // required for non-image binary files like .glb
        folder: '3d-models',
        public_id: filename.replace(/\.glb$/i, ''),
        overwrite: false,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

// GET /api/models  — list all models (public)
router.get('/', async (req, res) => {
  try {
    const models = await Model.find().sort({ createdAt: -1 });
    res.json(models);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch models', error: err.message });
  }
});

// GET /api/models/:id — get one model (public)
router.get('/:id', async (req, res) => {
  try {
    const model = await Model.findById(req.params.id);
    if (!model) return res.status(404).json({ message: 'Model not found' });
    res.json(model);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch model', error: err.message });
  }
});

// POST /api/models — upload a new model (admin only)
router.post('/', requireAdmin, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Model name is required' });
    }

    const uniqueFilename = `${Date.now()}-${req.file.originalname}`;
    const result = await uploadBufferToCloudinary(req.file.buffer, uniqueFilename);

    const newModel = await Model.create({
      name,
      description,
      fileUrl: result.secure_url,
      filePublicId: result.public_id,
      sizeInBytes: req.file.size,
    });

    res.status(201).json(newModel);
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
});

// PUT /api/models/:id — update name/description (admin only)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name, description } = req.body;
    const updated = await Model.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Model not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
});

// DELETE /api/models/:id — remove model + its Cloudinary file (admin only)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const model = await Model.findById(req.params.id);
    if (!model) return res.status(404).json({ message: 'Model not found' });

    await cloudinary.uploader.destroy(model.filePublicId, { resource_type: 'raw' });
    await model.deleteOne();

    res.json({ message: 'Model deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err.message });
  }
});

module.exports = router;
