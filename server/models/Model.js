const mongoose = require('mongoose');

const modelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    fileUrl: {
      type: String,
      required: true, // Cloudinary URL pointing to the .glb file
    },
    filePublicId: {
      type: String,
      required: true, // Cloudinary public_id, needed to delete the file later
    },
    thumbnailUrl: {
      type: String,
      default: '',
    },
    sizeInBytes: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model('Model', modelSchema);
