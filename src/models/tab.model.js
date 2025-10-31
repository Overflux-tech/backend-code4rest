const mongoose = require('mongoose');
const { toJSON } = require('./plugins');

const tabSchema = new mongoose.Schema(
  {
    // -------- TAB1 Fields --------
    title: { type: String, required: true },
    isSaleOn: { type: Boolean, default: false },
    isProductOfDay: { type: Boolean, default: false },
    isFavorite: { type: Boolean, default: false },
    developmentPlatform: { type: String },
    category: { type: String },
    platform: { type: String },
    rating: { type: Number, default: 0 },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    sales: { type: Number, default: 0 },
    startDate: { type: Date },
    endDate: { type: Date },
    liveDemo: { type: String },
    buyNow: { type: String },
    designSoftware: { type: String },
    description: { type: String },
    ratingCount: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    imageUrls: [{ type: String }],
    singleImage: { type: String },

    // -------- TAB2 Fields --------
    server: { type: String },
    database: { type: String },
    wpBuilder: { type: String },
    framework: { type: String },
    phpVersion: { type: Number },
    browserCompatibility: [{ type: String }],
    tab2ImageUrls: [{ type: String }],

    // -------- TAB3 Fields --------
    appPlatform: {
      type: String,
      required: true,
      trim: true,
    },
    language: {
      type: String,
      required: true,
      trim: true,
    },
    tab3Framework: {
      type: String,
      required: true,
      trim: true,
    },
    dartVersion: {
      type: Number,
      required: true,
      default: 0,
    },
    flutterVersion: {
      type: Number,
      required: true,
      default: 0,
    },
    androidStudioXcode: {
      type: String,
      required: true,
      trim: true,
    },
    minSdk: {
      type: Number,
      required: true,
      default: 0,
    },
    targetSdk: {
      type: Number,
      required: true,
      default: 0,
    },
    iosVersion: {
      type: String,
      required: true,
      trim: true,
    },
    buildTools: {
      type: String,
      required: true,
      trim: true,
    },

    // Tab4 Field
    tab4DesignSoftware: {
      type: String,
      required: true,
    },
    selectFileFormats: {
      type: [String],  // array of strings
      required: true,
      default: [],
    },
    dimensions: {
      type: String,
      required: true,
      trim: true,
    },
    layeredFiles: {
      type: Boolean,
      required: true,
      default: false,
    },
    fontsUsed: {
      type: [String],  // array of strings
      required: true,
      default: [],
    },

    //Tab5 fields
    tab5Language: {
      type: String,
      required: true,
      trim: true,
    },
    tab5Framework: {
      type: String,
      required: true,
      trim: true,
    },
    versionCompatibility: {
      type: String,
      required: true,
      trim: true,
    },
    selectedDependencies: {
      type: [String], // array of strings
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

tabSchema.plugin(toJSON);

/**
 * @typedef Tab
 */
const Tab = mongoose.model("Tab", tabSchema);
module.exports = Tab;
