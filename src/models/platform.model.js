const mongoose = require('mongoose');
const { toJSON } = require('./plugins');

const platformSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
},
{
    timestamps: true,
  }
);

platformSchema.plugin(toJSON); 

/**
 * @typedef Platform
 */
const Platform = mongoose.model("Platform", platformSchema);
module.exports = Platform;
