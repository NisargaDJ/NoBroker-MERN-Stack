
const SearchHistory = require("../models/SearchHistory");

async function searchProperties(req, res) {
  try {
    const {
      tab,
      city,
      localities = [],
      propertyType = "Full House",
      bhkTypes = [],
      propertyStatus = "",
      newBuilderProjects = false,

      tenantType = "",
      roomType = "",

      rentRange = {},
      availability = "",
      preferredTenants = [],
      furnishing = [],
      rentalPropertyTypes = [],
      parking = [],
      bathroom = "",
      floors = [],
      propertyAge = [],
      builtUpArea = {},
      foodIncluded = [],
      showOnly = [],
      visitWithinTwoDays = false,
      leaseOnly = false,
      removeSeenProperties = false,
    } = req.body;

    const normalizedTab = String(tab || "").toLowerCase();

    if (!["buy", "rent", "commercial"].includes(normalizedTab)) {
      return res.status(400).json({
        success: false,
        message: "Please select Buy, Rent, or Commercial.",
      });
    }

    if (!city || typeof city !== "string" || !city.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please select a city.",
      });
    }

    if (
      !Array.isArray(localities) ||
      localities.length > 3 ||
      localities.some(
        (item) => typeof item !== "string" || !item.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select up to three valid localities.",
      });
    }

    if (!Array.isArray(bhkTypes)) {
      return res.status(400).json({
        success: false,
        message: "BHK types must be an array.",
      });
    }

    const arrayFields = {
      preferredTenants,
      furnishing,
      rentalPropertyTypes,
      parking,
      floors,
      propertyAge,
      foodIncluded,
      showOnly,
    };

    for (const [field, value] of Object.entries(arrayFields)) {
      if (
        !Array.isArray(value) ||
        value.some((item) => typeof item !== "string")
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be an array of strings.`,
        });
      }
    }

    const normalizedPropertyType = String(propertyType).trim();

    const isRent = normalizedTab === "rent";
    const isFullHouse =
      normalizedPropertyType.toLowerCase() === "full house";

    // User ID is optional because searching does not require login.
    const userId = req.user?._id || req.user?.id || null;

    const validRange = (range, fieldName) => {
      if (
        !range ||
        typeof range !== "object" ||
        Array.isArray(range)
      ) {
        throw new Error(`${fieldName} must contain min and max values.`);
      }

      const min =
        range.min === "" || range.min == null
          ? null
          : Number(range.min);

      const max =
        range.max === "" || range.max == null
          ? null
          : Number(range.max);

      if (
        (min !== null && (!Number.isFinite(min) || min < 0)) ||
        (max !== null && (!Number.isFinite(max) || max < 0)) ||
        (min !== null && max !== null && min > max)
      ) {
        throw new Error(`Invalid ${fieldName} range.`);
      }

      return { min, max };
    };

    const normalizedRentRange = validRange(
      rentRange,
      "Rent"
    );

    const normalizedBuiltUpArea = validRange(
      builtUpArea,
      "Built-up area"
    );

    const searchData = {
      ...(userId ? { user: userId } : {}),

      tab: normalizedTab,
      city: city.trim(),
      localities: localities.map((item) => item.trim()),
      propertyType: normalizedPropertyType,

      bhkTypes:
        (!isRent || isFullHouse)
          ? bhkTypes
          : [],

      propertyStatus:
        !isRent && isFullHouse
          ? String(propertyStatus || "").trim()
          : "",

      newBuilderProjects:
        !isRent && isFullHouse
          ? Boolean(newBuilderProjects)
          : false,

      tenantType: isRent
        ? String(tenantType || "").trim()
        : "",

      roomType: isRent
        ? String(roomType || "").trim()
        : "",

      rentRange: isRent
        ? normalizedRentRange
        : { min: 0, max: null },

      availability: isRent
        ? String(availability || "").trim()
        : "",

      preferredTenants: isRent ? preferredTenants : [],
      furnishing: isRent ? furnishing : [],

      rentalPropertyTypes: isRent
        ? rentalPropertyTypes
        : [],

      parking: isRent ? parking : [],

      bathroom: isRent
        ? String(bathroom || "").trim()
        : "",

      floors: isRent ? floors : [],
      propertyAge: isRent ? propertyAge : [],

      builtUpArea: isRent
        ? normalizedBuiltUpArea
        : { min: null, max: null },

      foodIncluded: isRent ? foodIncluded : [],
      showOnly: isRent ? showOnly : [],

      visitWithinTwoDays:
        isRent ? Boolean(visitWithinTwoDays) : false,

      leaseOnly: isRent ? Boolean(leaseOnly) : false,

      removeSeenProperties:
        isRent ? Boolean(removeSeenProperties) : false,
    };

    let search = null;

    // Save search history only for authenticated users.
    if (userId) {
      search = await SearchHistory.create(searchData);
    }

    return res.status(200).json({
      success: true,
      message: userId
        ? "Search saved successfully."
        : "Search completed successfully.",

      searchId: search?._id || null,

      search: search
        ? {
            user: search.user,
            tab: search.tab,
            city: search.city,
            localities: search.localities,
            propertyType: search.propertyType,
            bhkTypes: search.bhkTypes,
            propertyStatus: search.propertyStatus,
            newBuilderProjects: search.newBuilderProjects,
            tenantType: search.tenantType,
            roomType: search.roomType,
            rentRange: search.rentRange,
            availability: search.availability,
            preferredTenants: search.preferredTenants,
            furnishing: search.furnishing,
            rentalPropertyTypes: search.rentalPropertyTypes,
            parking: search.parking,
            bathroom: search.bathroom,
            floors: search.floors,
            propertyAge: search.propertyAge,
            builtUpArea: search.builtUpArea,
            foodIncluded: search.foodIncluded,
            showOnly: search.showOnly,
            visitWithinTwoDays: search.visitWithinTwoDays,
            leaseOnly: search.leaseOnly,
            removeSeenProperties: search.removeSeenProperties,
            createdAt: search.createdAt,
          }
        : searchData,

      properties: [],
      count: 0,
    });
  } catch (error) {
    console.error("Search error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to complete your search.",
    });
  }
}

module.exports = { searchProperties };
