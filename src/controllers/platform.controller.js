const httpStatus = require('http-status');
const ApiError = require('../utils/ApiError');
const Joi = require('joi');
const { Platform } = require("../models");

// GET all platform
const getAllPlatform = {
    validation: {},

    handler: async (req, res) => {
        try {
            const platforms = await Platform.find();

            if (!platforms || platforms.length === 0) {
                throw new ApiError(httpStatus.NOT_FOUND, "No platform found");
            }

            res.status(httpStatus.OK).send(platforms);
        } catch (error) {
            // If it's not already an ApiError, wrap it
            if (!(error instanceof ApiError)) {
                throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, "Error fetching platform");
            }
            throw error;
        }
    },
};

// POST to add new platform (optional, for admin use)
const createPlatform = {
    validation: {
        body: Joi.object().keys({
            name: Joi.string().trim().required(),
            slug: Joi.string().trim().required(),
        }),
    },

    handler: async (req, res) => {
        const { name, slug } = req.body;

        // 🔍 Check if platform already exists
        const platformExists = await Platform.findOne({ slug: slug.toLowerCase() });
        if (platformExists) {
            throw new ApiError(httpStatus.BAD_REQUEST, "Platform already exists");
        }

        // 🧠 Create platform
        const platform = await Platform.create({
            name: name.trim(),
            slug: slug.trim().toLowerCase(),
        });

        res.status(httpStatus.CREATED).send(platform);
    },
};

module.exports = {
    getAllPlatform,
    createPlatform,
};