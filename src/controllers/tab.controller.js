const httpStatus = require('http-status');
const ApiError = require('../utils/ApiError');
const Joi = require('joi');
const { Tab } = require("../models");

// Create Tab
const createTab = {
    validation: {
        body: Joi.object().keys({
            // Tab1 + Tab2 validation
            title: Joi.string().required(),
            price: Joi.number().required(),
            isSaleOn: Joi.boolean().default(false),
            isProductOfDay: Joi.boolean().default(false),
            isFavorite: Joi.boolean().default(false),
            developmentPlatform: Joi.string().allow(""),
            category: Joi.string().allow(""),
            platform: Joi.string().allow(""),
            rating: Joi.number().allow(""),
            discountPrice: Joi.number().allow(""),
            sales: Joi.number().allow(""),
            startDate: Joi.date().optional().allow(null),
            endDate: Joi.date().optional().allow(null),
            liveDemo: Joi.string().uri().allow(""),
            buyNow: Joi.string().uri().allow(""),
            designSoftware: Joi.string().allow(""),
            description: Joi.string().allow(""),
            ratingCount: Joi.number().allow(""),
            commentCount: Joi.number().allow(""),
            imageUrls: Joi.alternatives().try(
                Joi.array().items(Joi.string().uri()),
                Joi.array().items(Joi.string())
            ).optional(),

            // Tab2 fields
            server: Joi.string().allow(""),
            database: Joi.string().allow(""),
            wpBuilder: Joi.string().allow(""),
            framework: Joi.string().allow(""),
            phpVersion: Joi.number().allow(""),
            browserCompatibility: Joi.array().items(Joi.string()).optional(),
            tab2ImageUrls: Joi.array().items(Joi.string().uri()).optional(),

            //Tab3 fields
            appPlatform: Joi.string()
                .trim()
                .required()
                .messages({ 'any.required': 'App Platform is required', 'string.empty': 'App Platform cannot be empty' }),

            language: Joi.string()
                .trim()
                .required()
                .messages({ 'any.required': 'Language is required', 'string.empty': 'Language cannot be empty' }),

            tab3Framework: Joi.string()
                .trim()
                .required().messages({
                    'any.required': 'Framework is required',
                    'string.base': 'Framework must be a string',
                    'string.empty': 'Framework cannot be empty',
                }).default(''),
            dartVersion: Joi.number()
                .min(0)
                .required()
                .messages({ 'any.required': 'Dart Version is required', 'number.base': 'Dart Version must be a number' }),

            flutterVersion: Joi.number()
                .min(0)
                .required()
                .messages({ 'any.required': 'Flutter Version is required', 'number.base': 'Flutter Version must be a number' }),

            androidStudioXcode: Joi.string()
                .trim()
                .required()
                .messages({ 'any.required': 'Android Studio / Xcode is required', 'string.empty': 'This field cannot be empty' }),

            minSdk: Joi.number()
                .min(0)
                .required()
                .messages({ 'any.required': 'Min SDK is required', 'number.base': 'Min SDK must be a number' }),

            targetSdk: Joi.number()
                .min(0)
                .required()
                .messages({ 'any.required': 'Target SDK is required', 'number.base': 'Target SDK must be a number' }),

            buildTools: Joi.string()
                .trim()
                .required()
                .messages({ 'any.required': 'Build Tools is required', 'string.empty': 'Build Tools cannot be empty' }),

            //Tab4 Fields
            tab4DesignSoftware: Joi.string()
                .trim()
                .required()
                .messages({
                    'string.base': 'Design Software must be a string',
                    'string.empty': 'Design Software is required',
                    'any.required': 'Design Software is required'
                }),

            selectFileFormats: Joi.array()
                .items(Joi.string())
                .min(1)
                .required()
                .messages({
                    'array.base': 'Select File Formats must be an array of strings',
                    'array.min': 'At least one file format must be selected',
                    'any.required': 'Select File Formats is required'
                }),

            dimensions: Joi.string()
                .trim()
                .required()
                .messages({
                    'string.base': 'Dimensions must be a string',
                    'string.empty': 'Dimensions is required',
                    'any.required': 'Dimensions is required'
                }),

            layeredFiles: Joi.boolean()
                .required()
                .messages({
                    'boolean.base': 'Layered Files must be true or false',
                    'any.required': 'Layered Files is required'
                }),

            fontsUsed: Joi.array()
                .items(Joi.string())
                .min(1)
                .required()
                .messages({
                    'array.base': 'Fonts Used must be an array of strings',
                    'array.min': 'At least one font must be selected',
                    'any.required': 'Fonts Used is required'
                }),

            //Tab5 Fields
            tab5Language: Joi.string()
                .trim()
                .required()
                .messages({
                    'string.base': 'Tab5 Language must be a string',
                    'string.empty': 'Tab5 Language is required',
                    'any.required': 'Tab5 Language is required',
                }),

            tab5Framework: Joi.string()
                .trim()
                .required()
                .messages({
                    'string.base': 'Tab5 Framework must be a string',
                    'string.empty': 'Tab5 Framework is required',
                    'any.required': 'Tab5 Framework is required',
                }),

            versionCompatibility: Joi.string()
                .trim()
                .required()
                .messages({
                    'string.base': 'Version Compatibility must be a string',
                    'string.empty': 'Version Compatibility is required',
                    'any.required': 'Version Compatibility is required',
                }),

            selectedDependencies: Joi.array()
                .items(Joi.string())
                .min(1)
                .required()
                .messages({
                    'array.base': 'Selected Dependencies must be an array of strings',
                    'array.min': 'At least one dependency must be selected',
                    'any.required': 'Selected Dependencies is required',
                }),
        }),
    },

    handler: async (req, res) => {
        try {
            const data = req.body;
            const baseUrl = req.protocol + "://" + req.get("host");
            const singleImage = req.file?.filename
                ? `${baseUrl}/uploads/${req.file.filename}`
                : "";

            const tab = await Tab.create({ ...data, singleImage });

            res.status(httpStatus.CREATED).json({
                status: httpStatus.OK,
                success: true,
                message: "Combined Tab created successfully",
                data: tab,
            });
        } catch (error) {
            console.error("Error creating Tab:", error);
            res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
                status: httpStatus.INTERNAL_SERVER_ERROR,
                success: false,
                message: "Error creating Tab",
                error: error.message,
            });
        }
    },
};

//update tab
const updateTab = {
    validation: {
        body: Joi.object().keys({
            // -------- TAB1 fields --------
            title: Joi.string().required(),
            isSaleOn: Joi.boolean().default(false),
            isProductOfDay: Joi.boolean().default(false),
            isFavorite: Joi.boolean().default(false),
            developmentPlatform: Joi.string().allow(""),
            category: Joi.string().allow(""),
            platform: Joi.string().allow(""),
            rating: Joi.number().allow(""),
            price: Joi.number().required(),
            discountPrice: Joi.number().allow(""),
            sales: Joi.number().allow(""),
            startDate: Joi.date().optional().allow(null),
            endDate: Joi.date().optional().allow(null),
            liveDemo: Joi.string().uri().allow(""),
            buyNow: Joi.string().uri().allow(""),
            designSoftware: Joi.string().allow(""),
            description: Joi.string().allow(""),
            ratingCount: Joi.number().allow(""),
            commentCount: Joi.number().allow(""),
            imageUrls: Joi.alternatives().try(
                Joi.array().items(Joi.string().uri()),
                Joi.array().items(Joi.string())
            ).optional(),

            // -------- TAB2 fields --------
            server: Joi.string().allow(""),
            database: Joi.string().allow(""),
            wpBuilder: Joi.string().allow(""),
            framework: Joi.string().allow(""),
            phpVersion: Joi.number().allow(""),
            browserCompatibility: Joi.array().items(Joi.string()).optional(),
            tab2ImageUrls: Joi.alternatives().try(
                Joi.array().items(Joi.string().uri()),
                Joi.array().items(Joi.string())
            ).optional(),

            //Tab3 fields
            appPlatform: Joi.string()
                .trim(),
            language: Joi.string()
                .trim(),

            tab3Framework: Joi.string()
                .trim(),
            dartVersion: Joi.number()
                .min(0),
            flutterVersion: Joi.number()
                .min(0),
            androidStudioXcode: Joi.string()
                .trim(),
            minSdk: Joi.number()
                .min(0),
            targetSdk: Joi.number()
                .min(0),

            buildTools: Joi.string()
                .trim(),
            tab4DesignSoftware: Joi.string()
                .trim(),

            //Tab4 Fields
            tab4DesignSoftware: Joi.string()
                .trim(),

            selectFileFormats: Joi.array()
                .items(Joi.string())
                .min(1),

            dimensions: Joi.string()
                .trim(),

            layeredFiles: Joi.boolean(),

            fontsUsed: Joi.array()
                .items(Joi.string())
                .min(1),

            //Tab5 fields
            tab5Language: Joi.string()
                .trim(),
            tab5Framework: Joi.string()
                .trim(),
            versionCompatibility: Joi.string()
                .trim(),
            selectedDependencies: Joi.array()
                .items(Joi.string())
                .min(1),
        }),
    },

    handler: async (req, res) => {
        try {
            const { id } = req.params;
            const updateData = req.body;

            const baseUrl = req.protocol + "://" + req.get("host");
            const singleImage = req.file?.filename
                ? `${baseUrl}/uploads/${req.file.filename}`
                : "";

            // merge image if uploaded
            const updateFields = { ...updateData };
            if (singleImage) updateFields.singleImage = singleImage;

            // update document
            const tab = await Tab.findByIdAndUpdate(id, updateFields, {
                new: true,
                runValidators: true,
            });

            if (!tab) {
                throw new ApiError(httpStatus.NOT_FOUND, `Tab with id ${id} not found`);
            }

            res.status(httpStatus.OK).json({
                // status: httpStatus.OK,
                success: true,
                message: "Tab updated successfully",
                data: tab,
            });
        } catch (error) {
            if (!(error instanceof ApiError)) {
                throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, "Error updating tab");
            }
            throw error;
        }
    },
};

const getAllTab = {
    handler: async (req, res) => {
        try {
            const { platform, isSaleOn, designSoftware } = req.query; // ✅ include all

            const filter = {};

            // 1️⃣ Platform filter (case-insensitive)
            //   if (platform) {
            //     filter.platform = { $regex: new RegExp(`^${platform}$`, "i") };
            //   }

            // 🔹 Multi-platform filter
            // 🔹 Multi-platform filter (case-insensitive)
            if (platform) {
                // Normalize platform input (handle array, commas, or single string)
                const rawPlatforms = Array.isArray(platform)
                    ? platform
                    : platform.split(",").map((p) => p.trim());

                const platforms = rawPlatforms.filter(Boolean); // remove empty

                if (platforms.length > 0) {
                    filter.platform = {
                        $in: platforms.map((p) => new RegExp(p, "i")),
                    };
                }
            }

            // 2️⃣ isSaleOn filter (boolean)
            if (isSaleOn !== undefined) {
                filter.isSaleOn = isSaleOn === "true";
            }

            // 3️⃣ designSoftware filter (case-insensitive, supports comma-separated)
            if (designSoftware) {
                const softwares = designSoftware.split(",").map((s) => s.trim());
                filter.designSoftware = {
                    $in: softwares.map((s) => new RegExp(`^${s}$`, "i")),
                };
            }

            const tab = await Tab.find(filter);

            if (!tab || tab.length === 0) {
                throw new ApiError(httpStatus.NOT_FOUND, "No tab found");
            }

            res.status(httpStatus.OK).send(tab);
        } catch (error) {
            if (!(error instanceof ApiError)) {
                throw new ApiError(
                    httpStatus.INTERNAL_SERVER_ERROR,
                    "Error fetching tab"
                );
            }
            throw error;
        }
    },
};

//Get by id
const getTabById = {
    validation: {
        params: {
            id: 'string',
        },
    },

    handler: async (req, res) => {
        try {
            const { id } = req.params;

            const tab = await Tab.findById(id);

            if (!tab) {
                throw new ApiError(httpStatus.NOT_FOUND, `Tab with id ${id} not found`);
            }

            res.status(httpStatus.OK).json({
                success: true,
                data: tab,
            });
        } catch (error) {
            if (!(error instanceof ApiError)) {
                throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Error fetching Tab by id');
            }
            throw error;
        }
    },
};

const deleteTab = {
    handler: async (req, res) => {
        const { _id } = req.params;

        const TabExist = await Tab.findOne({ _id });

        if (!TabExist) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Tab not exist');
        }

        await Tab.findByIdAndDelete(_id);

        res.status(200).send({
            status: 'success',
            message: 'Tab deleted successfully',
        });
    }
}

const getSearchTab = {
    handler: async (req, res) => {
        try {
            const { title, category, platform } = req.query;

            // Build conditions dynamically
            const conditions = [];

            if (title) {
                conditions.push({ title: { $regex: new RegExp(title, "i") } });
            }

            if (category) {
                conditions.push({ category: { $regex: new RegExp(category, "i") } });
            }

            if (platform) {
                conditions.push({ platform: { $regex: new RegExp(platform, "i") } });
            }

            if (designSoftware) {
                conditions.push({ designSoftware: { $regex: new RegExp(designSoftware, "i") } });
            }

            if (description) {
                conditions.push({ description: { $regex: new RegExp(description, "i") } });
            }

            if (conditions.length === 0) {
                return res.status(400).json({
                    status: 400,
                    message: "At least one search parameter is required",
                });
            }

            // OR search — match any condition
            const query = { $or: conditions };

            const results = await Tab.find(query);

            if (!results || results.length === 0) {
                return res.status(404).json({
                    status: 404,
                    message: "No matching tabs found",
                    data: [],
                });
            }

            res.status(200).json({
                status: 200,
                message: "Search results fetched successfully",
                data: results,
            });
        } catch (error) {
            console.error("❌ Error in getSearchTab:", error);
            res.status(500).json({
                status: 500,
                message: error.message || "Error fetching search results",
            });
        }
    },
};


module.exports = {
    createTab,
    getAllTab,
    getTabById,
    deleteTab,
    updateTab,
    getSearchTab
};