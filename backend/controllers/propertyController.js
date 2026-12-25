
const Property = require("../models/Property");
const mongoose = require("mongoose");

// PUBLIC: Retrieve properties with search filters.
async function getProperties(req, res) {
  try {
    const {
      tab = "buy",
      city,
      localities,
      propertyType,
      bhkTypes,
      propertyStatus,
      newBuilderProjects,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
    } = req.query;

    const filters = { available: true };

    const tabMap = {
      buy: "Buy",
      rent: "Rent",
      commercial: "Commercial",
    };

    const normalizedTab = String(tab).toLowerCase();

    if (!tabMap[normalizedTab]) {
      return res.status(400).json({
        success: false,
        message: "Invalid property category.",
      });
    }

    filters.adType = tabMap[normalizedTab];

    if (city) {
      filters.city = {
        $regex: `^${escapeRegex(String(city).trim())}$`,
        $options: "i",
      };
    }

    if (propertyType) {
      filters.propertyType = propertyType;
    }

    const localityList = parseList(localities);

    if (localityList.length > 0) {
      filters.locality = {
        $in: localityList.map(
          (locality) =>
            new RegExp(`^${escapeRegex(locality)}$`, "i")
        ),
      };
    }

    const bhkList = parseList(bhkTypes);

    if (bhkList.length > 0) {
      filters.bhkType = { $in: bhkList };
    }

    if (propertyStatus) {
      filters.propertyStatus = propertyStatus;
    }

    if (
      newBuilderProjects === "true" ||
      newBuilderProjects === true
    ) {
      filters.isBuilderProject = true;
    }

    if (minPrice !== undefined && minPrice !== "") {
      const value = Number(minPrice);

      if (!Number.isFinite(value) || value < 0) {
        return res.status(400).json({
          success: false,
          message: "Minimum price must be a valid non-negative number.",
        });
      }

      filters.price = {
        ...filters.price,
        $gte: value,
      };
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const value = Number(maxPrice);

      if (!Number.isFinite(value) || value < 0) {
        return res.status(400).json({
          success: false,
          message: "Maximum price must be a valid non-negative number.",
        });
      }

      filters.price = {
        ...filters.price,
        $lte: value,
      };
    }

    if (
      filters.price?.$gte !== undefined &&
      filters.price?.$lte !== undefined &&
      filters.price.$gte > filters.price.$lte
    ) {
      return res.status(400).json({
        success: false,
        message: "Minimum price cannot exceed maximum price.",
      });
    }

    const pageNumber = Math.max(
      1,
      Number.parseInt(page, 10) || 1
    );

    const pageSize = Math.min(
      50,
      Math.max(1, Number.parseInt(limit, 10) || 10)
    );

    const [properties, total] = await Promise.all([
      Property.find(filters)
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize)
        .lean(),

      Property.countDocuments(filters),
    ]);

    return res.status(200).json({
      success: true,
      count: properties.length,
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / pageSize),
      properties,
    });
  } catch (error) {
    console.error("Get properties error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve properties.",
    });
  }
}

// AUTHENTICATED: Retrieve properties posted by the logged-in user.
async function getMyProperties(req, res) {
  try {
    const properties = await Property.find({
      owner: req.user._id,
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    console.error("Get my properties error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve your properties.",
    });
  }
}

// AUTHENTICATED: Create a new property.
async function createProperty(req, res) {
  try {
    const {
      title,
      description,
      propertyType,
      adType,
      commercialAdType,
      rentType,
      tenantType,
      roomType,
      city,
      locality,
      bhkType,
      propertyStatus,
      area,
      price,
      image,
      images,
      builderName,
      isBuilderProject,
      furnishing,
      bathrooms,
    } = req.body;

    if (
      !title?.trim() ||
      !propertyType?.trim() ||
      !adType ||
      !city?.trim() ||
      !locality?.trim() ||
      price === undefined ||
      price === null ||
      price === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required property details.",
      });
    }

    const numericPrice = Number(price);
    const numericArea = Number(area || 0);
    const numericBathrooms = Number(bathrooms || 0);

    if (
      !Number.isFinite(numericPrice) ||
      numericPrice < 0 ||
      !Number.isFinite(numericArea) ||
      numericArea < 0 ||
      !Number.isFinite(numericBathrooms) ||
      numericBathrooms < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid numeric property details.",
      });
    }

    const property = await Property.create({
      postingDetails: req.body.postingDetails || {},
      title: title.trim(),
      description: description || "",
      propertyType: propertyType.trim(),
      adType,
      commercialAdType: commercialAdType || "",
      rentType: rentType || "",
      tenantType: tenantType || "",
      roomType: roomType || "",
      city: city.trim(),
      locality: locality.trim(),
      bhkType: bhkType || "",
      propertyStatus: propertyStatus || "",
      area: numericArea,
      price: numericPrice,
      image: image || "",
      images: Array.isArray(images) ? images : [],
      ownerName: req.user.name || "",
      ownerPhone: req.user.phone || "",
      owner: req.user._id,
      builderName: builderName || "",
      isBuilderProject: Boolean(isBuilderProject),
      furnishing: furnishing || "",
      bathrooms: numericBathrooms,
    });

    return res.status(201).json({
      success: true,
      message: "Property posted successfully.",
      property,
    });
  } catch (error) {
    console.error("Create property error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create property.",
    });
  }
}

// AUTHENTICATED: Update a property owned by the logged-in user.
async function updateProperty(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID.",
      });
    }

    const property = await Property.findOne({
      _id: id,
      owner: req.user._id,
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found or you are not authorized to edit it.",
      });
    }

    const allowedFields = [
      "postingDetails",
      "title",
      "description",
      "propertyType",
      "adType",
      "commercialAdType",
      "rentType",
      "tenantType",
      "roomType",
      "city",
      "locality",
      "bhkType",
      "propertyStatus",
      "area",
      "price",
      "image",
      "images",
      "builderName",
      "isBuilderProject",
      "furnishing",
      "bathrooms",
      "listingStatus",
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    }

    await property.save();

    return res.status(200).json({
      success: true,
      message: "Property updated successfully.",
      property,
    });
  } catch (error) {
    console.error("Update property error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update property.",
    });
  }
}

function parseList(value) {
  if (Array.isArray(value)) {
    return value
      .flatMap((item) => String(item).split(","))
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (typeof value !== "string" || !value.trim()) {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = {
  getProperties,
  getMyProperties,
  createProperty,
  updateProperty,
};
