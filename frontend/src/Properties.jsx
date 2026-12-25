import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { UserRound, ChevronDown as LucideChevronDown, Menu as LucideMenu, X as LucideX } from "lucide-react";
import {
  AppBar, Toolbar, Box, Stack, Grid, Card, CardContent, CardMedia,
  Button, IconButton, Typography, Breadcrumbs, Link, Divider,
  FormControl, FormControlLabel, Radio, RadioGroup, Checkbox, Select,
  MenuItem, Chip, CircularProgress, Alert, Paper, Container, Tooltip,
  Tabs, Tab, TextField, Slider
} from "@mui/material";
import {
  LocationOn, Bed, Straighten, Favorite, FavoriteBorder, Search, Tune,
  KeyboardArrowDown, ChevronRight, Home, VerifiedUser, HelpOutlineOutlined,
  Edit, NotificationsNone, AccountCircle, Refresh, Apartment, Villa,
  Landscape, CalendarMonth, SquareFoot, Wifi, Pool, FitnessCenter,
  LocalParking, AcUnit, Security, Balcony, CreditCardOutlined, Menu as MenuIcon,
  FormatListBulleted, MapOutlined, Close, Handyman, Groups,
  OpenInNew, FlagOutlined, Explore, Bathtub
} from "@mui/icons-material";
import "./Properties.css";

const icon_furnish = "data:image/png;base64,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";
const icon_apartment = "data:image/png;base64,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";
const icon_tenants = "data:image/png;base64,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";
const icon_calendar = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAD5UlEQVR4nJVWz4scRRT+3qvuqp7dGd01bGA9uHFBcMkpksuCQS85eYwXBXPLPxVYVAIigqAIuXkzl4CY+Ae4QdAVs67O7vR2T1fXex56+8f0dPbHo2Gmq957X72vXn1dpKpYMoF03njZ4RxjtMF8fjCD+QKHhekQBtY6EB+gVeq5hDx4AFo/PcvmPpt7BlQxn/smHXewqaFIBYX3QTWOYyJS1V+eP3NutLm5mSSjlRULgOriDSM9DU+e/ATI7u7uZJy8qsqo+pEAVTgbg1AGRIysoBf7fx5Nj+9/+i6AIl+qnczRPylIoigBIIAKzBIj1Nvk3/b/ePr05+nJzBhzkmbeh7XJmo1tj1JjjJ9nL18eArJx/Q1rI0De3t6+ffuWswsAHUQFBHt7e4eHh6urY2utAYkPeZYHkd5TlmUQYWY2rKomirI8f/7s1+PpbJgiANNplp3Ok2T0wYd3bt58pwx4/PjHvw7+fvDgk4WIqmCCBjx69C2Az+7fY8bRUfrw4d7J7GRjY4y6U7kL8PraqCxLNpwkiQLGIEnsW1tv/jfN19c6e0ht8ZPXEgBEUIVzLp2l3pfAwiFqAbxXa+1KshpKLTxGMe7evZPnIIIPvbohgojw8b2PAMwLxDHS9NSYOJRlNd+QHzVoCuRzL0qj0aqLEAQ+gBmsQNnJTSCCqdZUggjGIJSIjAMQBEFB1Lq3FajSLE1nJ+kXn3/pnBMNPgRVYTW1SwAJIEQMgMgAICJVUiHmCOB0NisK71zbri2As8izeRwnOzs7N7a2FKEIQVVZO5SSVEkBEGkNwyoUmfi773/wXpyLuXPqW4AyYG19HcCNra1b720DKBUiA2JSMUAMdNr84CAzbCaTSc8/6r7Y2IpIkozO5ggwCy2xrLxNO1oblaGM4qjn0L5X3SZStoqzbNQgSN2w7YoliIrWs2agAgBBAtDtyp6M9gC405HDy7rSx0Q6TzOybNod71cwtASq2SAZ+CjUu/AKYi8G6IgDdf432TscDGFcSBGdO9sNl0GMq33QL4WxaJehaDhZxwgAsRIRUUWjuSjkalbTSLJcxCCAGRq8yLSbqt25dlQV1l6NsWVzzvVGogYhBIxXzOb1jW++/sq5UeMh7R1HtNckFSckofDW2vF4dO3aeg/g7FahAlVAcfTv8Yv932ezU+YzaCU+K59E+l0oIGE2DMmzbHf3/fFqxYE2LC1cvMoQ4ti0eFWOzkmQoVNhCAYopaKhiA0zt5fKugJVVWVmEWnWXlsrD4NqQCAFvC9cbAXgVsKBRbkmAMyoBaDRrDbtUM8xAAWxaXSD+9PLAT1FvIwZthiK+R9jOsytavmZZQAAAABJRU5ErkJggg==";
const icon_office = "data:image/png;base64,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";
const icon_parking = "data:image/png;base64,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";
const API_URL = "http://localhost:5000/api/properties";
const BHK_OPTIONS = ["1 RK", "1 BHK", "1.5 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK", "4+ BHK"];
const PINK = "#ed174f";
const RENT_GREEN = "#15945b";
const DARK = "#303e4f";
const MUTED = "#718096";

// Returns the local timestamp at which a booked visit slot ends.
function getScheduledVisitEndTime(scheduled) {
  if (!scheduled?.date || !scheduled?.slot) return null;

  const visitDate = new Date(scheduled.date);
  if (Number.isNaN(visitDate.getTime())) return null;

  const endTimeText = String(scheduled.slot).split("-").pop().trim();
  const match = endTimeText.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let hours = Number(match[1]) % 12;
  const minutes = Number(match[2]);
  if (match[3].toUpperCase() === "PM") hours += 12;

  visitDate.setHours(hours, minutes, 0, 0);
  return visitDate.getTime();
}

function readSavedSearch() {
  try {
    return JSON.parse(sessionStorage.getItem("nobrokerLastSearch") || "null");
  } catch {
    return null;
  }
}

function formatPrice(price) {
  if (price === undefined || price === null || price === "") return "Price on request";
  const amount = Number(price);
  return Number.isFinite(amount)
    ? `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
    : "Price on request";
}

function formatPriceShort(price) {
  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Price on request";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return formatPrice(amount);
}

function formatEstimatedEmi(price) {
  const principal = Number(price);
  if (!Number.isFinite(principal) || principal <= 0) return "—";
  const monthlyRate = 8.5 / 12 / 100;
  const months = 20 * 12;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
    (Math.pow(1 + monthlyRate, months) - 1);
  return formatPriceShort(Math.round(emi));
}

function formatAvailabilityDate(value) {
  if (!value) return "Available Now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }).replace(/ /g, "-");
}

function matchesText(value, selected) {
  return String(value || "").toLowerCase() === String(selected || "").toLowerCase();
}

function normalizedValues(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim().toLowerCase()).filter(Boolean);
  return String(value || "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
}

const samplePhotos = {
 rent: ['1505693416388-ac5ce068fe85','1522708323590-d24dbb6b0267','1620626011761-996317b8d101'],
 buy: ['1600210492486-724fe5c67fb0','1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea'],
 commercial: ['1497366754035-f200968a6e72','1497366811353-6870744d04b2','1524758631624-e2822e304c36']
};
function ListingGallery({property, category, prefix}) {
 const actual = [...new Set([...(Array.isArray(property.images)?property.images:[]), ...(Array.isArray(property.photos)?property.photos:[]), ...(Array.isArray(property.propertyImages)?property.propertyImages:[]), ...(Array.isArray(property.gallery)?property.gallery:[]), property.image].map(x=>typeof x==='string'?x:x?.url||x?.imageUrl||x?.src).filter(Boolean))];
 // Demo galleries are explicitly labeled; preserve multi-photo uploaded listings.
 const demo = property.isDemo === true || property.isSample === true || (!property.ownerId && !property.userId && !property.createdBy && actual.length < 2);
 const photos = demo ? samplePhotos[category].map((id,i)=>`/property-images/${category}/property-0${i+1}.jpg`) : actual.length ? actual : samplePhotos[category].map((id,i)=>`/property-images/${category}/property-0${i+1}.jpg`);
 const [index,setIndex]=useState(0); const [paused,setPaused]=useState(false); const [failed,setFailed]=useState(false);
 useEffect(()=>{if(paused||photos.length<2)return;const timer=setInterval(()=>setIndex(i=>(i+1)%photos.length),3500);return ()=>clearInterval(timer)},[paused,photos.length]);
 const current=index%photos.length; const src=photos[current];
 useEffect(()=>setFailed(false),[src]);
 return <div className="listing-gallery" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>{failed?<div className="listing-photo-missing">Photo unavailable</div>:<img className={`${prefix}-image`} src={src} alt={(demo||!actual.length)?'Illustrative property interior':'Property photo'} onError={()=>setFailed(true)}/>}<span className={`${prefix}-image-count`}>{current+1}/{photos.length}</span>{(demo||!actual.length)&&<span className="listing-demo-label">Sample photo</span>}</div>;
}

function getPropertyImage(property)
 {
  const normalize = (value) =>
    String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

  const tab = normalize(
    property.adType || property.tab || property.listingType || ""
  );

  const rentType = normalize(
    property.rentType ||
    property.rentalType ||
    property.propertySubType ||
    property.accommodationType ||
    property.propertyType ||
    ""
  );

  const bhk = normalize(
    property.bhkType || property.bhk || property.bedrooms || ""
  );

  // Representative category images
  const images = {
    pg: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900",
    flatmates: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900",
    oneBhk: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
    twoBhk: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    largeHouse: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
  };

  // Rent: PG / Hostel
  if (
    tab === "rent" &&
    (rentType.includes("pg") || rentType.includes("hostel"))
  ) {
    return images.pg;
  }

  // Rent: Flatmates
  if (
    tab === "rent" &&
    (rentType.includes("flatmate") || rentType.includes("shared"))
  ) {
    return images.flatmates;
  }

  // Buy and Rent: select a representative image by BHK
  if (bhk.includes("1") || bhk.includes("rk")) {
    return images.oneBhk;
  }

  if (bhk.includes("2")) {
    return images.twoBhk;
  }

  if (
    bhk.includes("3") ||
    bhk.includes("4") ||
    bhk.includes("5")
  ) {
    return images.largeHouse;
  }

  // Use the actual MongoDB image if no category matches
  const candidate =
    property.image ||
    property.images?.[0] ||
    property.photos?.[0] ||
    property.propertyImages?.[0] ||
    property.gallery?.[0];

  if (typeof candidate === "string") return candidate;

  return (
    candidate?.url ||
    candidate?.imageUrl ||
    candidate?.src ||
    images.twoBhk
  );
}

function matchesRentSubtype(property, selectedSubtype) {
  if (!selectedSubtype) return true;

  const candidates = [
    property.rentType,
    property.rentalType,
    property.propertySubType,
    property.listingType,
    property.propertyType,
    property.accommodationType,
  ]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase().trim());

  const subtype = selectedSubtype.toLowerCase().trim();

  if (subtype === "pg / hostel") {
    return candidates.some(
      (value) => value.includes("pg") || value.includes("hostel")
    );
  }

  if (subtype === "flatmates") {
    return candidates.some(
      (value) => value.includes("flatmate") || value.includes("shared")
    );
  }

  if (subtype === "full house") {
    return candidates.some(
      (value) => value.includes("full house")
    );
  }

  return true;
}

const AMENITIES = [
  { label: "Swimming Pool", icon: <Pool /> },
  { label: "Gym", icon: <FitnessCenter /> },
  { label: "Parking", icon: <LocalParking /> },
  { label: "Air Conditioning", icon: <AcUnit /> },
  { label: "Security", icon: <Security /> },
  { label: "Balcony", icon: <Balcony /> },
  { label: "Wi-Fi", icon: <Wifi /> },
];

export default function Properties({ loggedInUser: appLoggedInUser = null, onRequestLogin, onLogout, onPostProperty, onMyProperties } = {}) {
  const savedSearch = useMemo(() => readSavedSearch(), []);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("nobrokerUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    setLoggedInUser(appLoggedInUser);
  }, [appLoggedInUser]);

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [sortOrder, setSortOrder] = useState("default");
  const [headerLocalities, setHeaderLocalities] = useState(savedSearch?.localities || []);
  const [headerLocalityInput, setHeaderLocalityInput] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [scheduleProperty, setScheduleProperty] = useState(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [mapProvider, setMapProvider] = useState("osm");
  const [scheduleDateOffset, setScheduleDateOffset] = useState(0);
  const [schedulePeriod, setSchedulePeriod] = useState("Morning");
  const [selectedScheduleSlot, setSelectedScheduleSlot] = useState("");
  const [selectedScheduleDate, setSelectedScheduleDate] = useState("");
  const [scheduledVisits, setScheduledVisits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nobrokerScheduledVisits") || "{}");
    } catch {
      return {};
    }
  });

  // Expire visits at the end of their selected slot, without a page refresh.
  useEffect(() => {
    const removeExpiredVisits = () => {
      const now = Date.now();
      setScheduledVisits((currentVisits) => {
        const activeVisits = Object.fromEntries(
          Object.entries(currentVisits || {}).filter(([, visit]) => {
            const endTime = getScheduledVisitEndTime(visit);
            return endTime === null || endTime > now;
          })
        );
        return Object.keys(activeVisits).length === Object.keys(currentVisits || {}).length
          ? currentVisits : activeVisits;
      });
    };

    const now = Date.now();
    const endTimes = Object.values(scheduledVisits || {})
      .map(getScheduledVisitEndTime)
      .filter((time) => time !== null);
    let expiryTimer;
    if (endTimes.some((time) => time <= now)) {
      removeExpiredVisits();
    } else if (endTimes.length) {
      expiryTimer = window.setTimeout(removeExpiredVisits,
        Math.min(2147483647, Math.max(1, Math.min(...endTimes) - now)));
    }
    window.addEventListener("focus", removeExpiredVisits);
    document.addEventListener("visibilitychange", removeExpiredVisits);
    return () => {
      window.clearTimeout(expiryTimer);
      window.removeEventListener("focus", removeExpiredVisits);
      document.removeEventListener("visibilitychange", removeExpiredVisits);
    };
  }, [scheduledVisits]);

  useEffect(() => {
    localStorage.setItem("nobrokerScheduledVisits", JSON.stringify(scheduledVisits));
  }, [scheduledVisits]);

  // Map view is a fixed, full-screen workspace: only its property panel scrolls.
  useEffect(() => {
    const className = "nobroker-map-view-open";
    if (viewMode === "map") {
      document.body.classList.add(className);
      document.documentElement.classList.add(className);
    } else {
      document.body.classList.remove(className);
      document.documentElement.classList.remove(className);
    }

    return () => {
      document.body.classList.remove(className);
      document.documentElement.classList.remove(className);
    };
  }, [viewMode]);
  const [searchMode, setSearchMode] = useState("location");
  const [showMetroPanel, setShowMetroPanel] = useState(false);
  const [showLocationPanel, setShowLocationPanel] = useState(false);
  const [metroQuery, setMetroQuery] = useState("");
  const [expandedMetroLine, setExpandedMetroLine] = useState("");
  const [selectedMetroStations, setSelectedMetroStations] = useState([]);
  const [locationQuery, setLocationQuery] = useState("");
  const [activeFilterTab, setActiveFilterTab] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    propertyType: true, bhk: true, budget: true, status: true,
    possession: true, area: true, amenities: true
  });

  const [selectedType, setSelectedType] = useState("Residential");
  const [apartmentTypes, setApartmentTypes] = useState([]);
  const isRent = String(savedSearch?.tab || "").toLowerCase() === "rent";
  const isCommercial =
  String(savedSearch?.tab || "").toLowerCase() === "commercial";

const isCommercialRent =
  isCommercial &&
  String(savedSearch?.commercialTransactionType || "").toLowerCase() === "rent";

const isCommercialBuy =
  isCommercial &&
  String(savedSearch?.commercialTransactionType || "").toLowerCase() === "buy";

const [commercialFilterValues, setCommercialFilterValues] = useState({
  propertyTypes: [],
  rentRange: [0, 500000],
  builtUpArea: [0, 50000],
  furnishing: [],
  buildingTypes: [],
  availability: [],
  parking: [],
  showOnlyPhotos: false,
  removeSeen: false,
  amenities: [],
  floors: [],
  customFloor: "",
  propertyAge: "",
});
  const [selectedBHK, setSelectedBHK] = useState(savedSearch?.bhkTypes || []);
  const [selectedRentSubtype, setSelectedRentSubtype] = useState(savedSearch?.propertyType || "Full House");
  const [selectedTenantType, setSelectedTenantType] = useState(savedSearch?.tenantType || "");
  const [selectedRoomType, setSelectedRoomType] = useState(savedSearch?.roomType || "");
  const [rentFilterValues, setRentFilterValues] = useState({
    bhk: [], rentRange: null, availability: "", preferredTenants: [], propertyTypes: [], furnishing: [],
    parking: [], visitWithinTwoDays: false, leaseOnly: false, builtUpArea: [0, 5000],
    propertyAge: "", bathrooms: "", floors: [], showOnly: [], removeSeen: false,
    pgFor: "Anyone", roomTypes: [], preferredFor: [], foodIncluded: [],
    attachedBathroom: false, flatmateRoomType: [], tenantGender: "",
  });
  const [selectedStatus, setSelectedStatus] = useState(savedSearch?.propertyStatus || "");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [possessionYear, setPossessionYear] = useState("");
  const [minArea, setMinArea] = useState("");
  const [maxArea, setMaxArea] = useState("");
  const [amenities, setAmenities] = useState([]);
  const [builderOnly, setBuilderOnly] = useState(Boolean(savedSearch?.newBuilderProjects));
  const [gradeABuilders, setGradeABuilders] = useState(false);

  const [appliedFilters, setAppliedFilters] = useState({
    type: "Residential",
    apartmentTypes: [],
    bhk: savedSearch?.bhkTypes || [],
    status: savedSearch?.propertyStatus || "",
    price: "all",
    minBudget: "",
    maxBudget: "",
    possessionYear: "",
    minArea: "",
    maxArea: "",
    amenities: [],
    builder: Boolean(savedSearch?.newBuilderProjects),
    gradeABuilders: false,
    rentSubtype: savedSearch?.propertyType || "Full House",
    tenantType: savedSearch?.tenantType || "",
    roomType: savedSearch?.roomType || "",
  });

  useEffect(() => {
    let cancelled = false;
    async function loadProperties() {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get(API_URL, {
  params: {
    tab: savedSearch?.tab || "buy",
  },
});

if (!response.data?.success) {
  throw new Error("The property API did not return a successful response.");
}
        if (!cancelled) setProperties(response.data.properties || []);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || err.message ||
            "Unable to load properties. Check that your backend is running.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadProperties();
    return () => { cancelled = true; };
  }, []);

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (savedSearch?.city) {
      result = result.filter((property) => matchesText(property.city, savedSearch.city));
    }
    if (savedSearch?.tab) {
      const wantedTab = savedSearch.tab.toLowerCase();
      result = result.filter((property) =>
        String(property.adType || "").toLowerCase() === wantedTab
      );
    }
    if (savedSearch?.localities?.length) {
      const wanted = savedSearch.localities.map((item) => item.toLowerCase());
      result = result.filter((property) => wanted.includes(String(property.locality || "").toLowerCase()));
    }

    if (isCommercial) {
      // Commercial is one homepage tab. Its Rent/Buy radio selection is
      // stored separately as commercialTransactionType in the homepage search.
      result = result.filter((property) => String(property.adType || "").toLowerCase() === "commercial");
      if (savedSearch?.commercialTransactionType) {
        const transaction = String(savedSearch.commercialTransactionType).toLowerCase();
        result = result.filter((property) => {
          const listingTransaction = String(property.commercialAdType || "").toLowerCase();
          if (transaction === "rent") return listingTransaction === "rent";
          if (transaction === "buy") return ["sale", "buy"].includes(listingTransaction);
          return true;
        });
      }

      const commercial = appliedFilters.commercialFilters || commercialFilterValues;
      const matchesSelected = (value, selected) => {
        if (!selected?.length) return true;
        if (value === undefined || value === null || value === "") return true;
        const values = normalizedValues(value);
        return selected.some((item) => values.includes(String(item).toLowerCase()));
      };
      if (commercial.propertyTypes?.length) {
        result = result.filter((property) => matchesSelected(property.propertyType || property.commercialPropertyType, commercial.propertyTypes));
      }
      if (commercial.furnishing?.length) {
        result = result.filter((property) => matchesSelected(property.furnishing || property.furnishingStatus, commercial.furnishing));
      }
      if (commercial.buildingTypes?.length) {
        result = result.filter((property) => matchesSelected(property.buildingType || property.propertyBuildingType, commercial.buildingTypes));
      }
      if (commercial.parking?.length) {
        result = result.filter((property) => matchesSelected(property.parking || property.parkingType, commercial.parking));
      }
      if (commercial.availability?.length) {
        result = result.filter((property) => matchesSelected(property.availability || property.availableFrom, commercial.availability));
      }
      if (Array.isArray(commercial.rentRange) && String(savedSearch?.commercialTransactionType || "").toLowerCase() === "rent") {
        const [minimum, maximum] = commercial.rentRange;
        result = result.filter((property) => Number(property.price) >= Number(minimum) && Number(property.price) <= Number(maximum));
      }
      if (Array.isArray(commercial.builtUpArea)) {
        const [minimum, maximum] = commercial.builtUpArea;
        result = result.filter((property) => {
          const area = Number(property.builtUpArea ?? property.area ?? 0);
          return area >= Number(minimum) && area <= Number(maximum);
        });
      }
      if (commercial.showOnlyPhotos) {
        result = result.filter((property) => Boolean(property.image || property.images?.length || property.photos?.length));
      }
      if (commercial.removeSeen) {
        const seen = JSON.parse(sessionStorage.getItem("nobrokerSeenProperties") || "[]");
        result = result.filter((property) => !seen.includes(String(property._id || property.id)));
      }
    } else if (isRent) {
      result = result.filter((property) => matchesRentSubtype(property, appliedFilters.rentSubtype));

      const rentFilters = appliedFilters.rentFilters || {};
      const readField = (property, names) => {
        for (const name of names) {
          if (property[name] !== undefined && property[name] !== null && property[name] !== "") return property[name];
        }
        return undefined;
      };
      const optionalArrayMatch = (property, selected, fields) => {
        if (!selected?.length) return true;
        const value = readField(property, fields);
        // Older listings may not contain this optional field. Keep those listings
        // visible rather than hiding them based on data the database does not have.
        if (value === undefined) return true;
        const available = normalizedValues(value);
        return selected.some((item) => available.includes(String(item).toLowerCase()));
      };
      const optionalChoiceMatch = (property, selected, fields) => {
        if (!selected) return true;
        const value = readField(property, fields);
        if (value === undefined) return true;
        return normalizedValues(value).includes(String(selected).toLowerCase());
      };
      const optionalBooleanMatch = (property, selected, fields) => {
        if (!selected) return true;
        const value = readField(property, fields);
        return value === undefined ? true : value === true || String(value).toLowerCase() === "true";
      };

      // Rent range applies to the monthly price field used by the property cards.
      if (Array.isArray(rentFilters.rentRange)) {
        const [minimum, maximum] = rentFilters.rentRange;
        result = result.filter((property) => {
          const price = Number(property.price);
          return !Number.isFinite(price) || (price >= Number(minimum) && price <= Number(maximum));
        });
      }
      if (rentFilters.builtUpArea) {
        const [minimumArea, maximumArea] = rentFilters.builtUpArea;
        result = result.filter((property) => {
          const area = Number(readField(property, ["builtUpArea", "area"]));
          return !Number.isFinite(area) || (area >= Number(minimumArea) && area <= Number(maximumArea));
        });
      }
      result = result.filter((property) =>
        optionalArrayMatch(property, rentFilters.preferredTenants, ["preferredTenants", "tenantType", "preferredTenant", "genderPreference"]) &&
        optionalArrayMatch(property, rentFilters.propertyTypes, ["propertyType", "apartmentType"]) &&
        optionalArrayMatch(property, rentFilters.furnishing, ["furnishing", "furnishingStatus"]) &&
        optionalArrayMatch(property, rentFilters.parking, ["parking", "parkingType"]) &&
        optionalArrayMatch(property, rentFilters.floors, ["floor", "floors", "floorNumber"]) &&
        optionalArrayMatch(property, rentFilters.roomTypes, ["roomType", "sharingType", "accommodationType"]) &&
        optionalArrayMatch(property, rentFilters.preferredFor, ["preferredFor", "tenantType", "preferredTenant"]) &&
        optionalArrayMatch(property, rentFilters.foodIncluded, ["foodIncluded", "foodOptions"]) &&
        optionalArrayMatch(property, rentFilters.flatmateRoomType, ["roomType", "sharingType"]) &&
        optionalArrayMatch(property, rentFilters.showOnly, ["showOnly", "amenities"]) &&
        optionalChoiceMatch(property, rentFilters.availability, ["availability", "availableFrom"]) &&
        optionalChoiceMatch(property, rentFilters.pgFor === "Anyone" ? "" : rentFilters.pgFor, ["pgFor", "tenantGender", "genderPreference"]) &&
        optionalChoiceMatch(property, rentFilters.tenantGender, ["tenantGender", "genderPreference"]) &&
        optionalChoiceMatch(property, rentFilters.propertyAge, ["propertyAge", "ageOfProperty"]) &&
        optionalChoiceMatch(property, rentFilters.bathrooms, ["bathrooms", "bathroomCount"]) &&
        optionalBooleanMatch(property, rentFilters.leaseOnly, ["leaseOnly", "isLeaseProperty"]) &&
        optionalBooleanMatch(property, rentFilters.visitWithinTwoDays, ["visitWithinTwoDays", "ownerVisitWithinTwoDays"]) &&
        optionalBooleanMatch(property, rentFilters.attachedBathroom, ["attachedBathroom", "hasAttachedBathroom"])
      );
      if (appliedFilters.rentSubtype === "Full House" && appliedFilters.bhk.length) {
        result = result.filter((property) => appliedFilters.bhk.includes(property.bhkType));
      }
      if (appliedFilters.tenantType) {
        const wantedTenants = normalizedValues(appliedFilters.tenantType);
        result = result.filter((property) => {
          const available = normalizedValues(property.tenantType || property.preferredTenant || property.genderPreference);
          return !available.length || wantedTenants.some((tenant) => available.includes(tenant));
        });
      }
      if (appliedFilters.roomType) {
        const wantedRooms = normalizedValues(appliedFilters.roomType);
        result = result.filter((property) => {
          const available = normalizedValues(property.roomType || property.sharingType || property.accommodationType);
          return !available.length || wantedRooms.some((room) => available.includes(room));
        });
      }
    } else {
      if (appliedFilters.type === "Residential") {
        result = result.filter((property) =>
          ["residential", "full house"].includes(String(property.propertyType || "").toLowerCase())
        );
     } else if (appliedFilters.type === "Commercial") {
  result = result.filter(
    (property) => String(property.adType || "").toLowerCase() === "commercial"
  );
}

      if (appliedFilters.apartmentTypes.length) {
        result = result.filter((property) => {
          const type = String(property.apartmentType || "").toLowerCase();
          return appliedFilters.apartmentTypes.some((wanted) =>
            wanted.toLowerCase() === type ||
            (wanted === "Villa" && type.includes("villa")) ||
            (wanted === "Plot" && (type.includes("plot") || type.includes("land")))
          );
        });
      }
      if (appliedFilters.bhk.length) {
        result = result.filter((property) => appliedFilters.bhk.includes(property.bhkType));
      }
      if (appliedFilters.status) {
        result = result.filter((property) => matchesText(property.propertyStatus, appliedFilters.status));
      }
      if (appliedFilters.builder) {
        result = result.filter((property) => property.isBuilderProject === true);
      }
      if (appliedFilters.gradeABuilders) {
        result = result.filter((property) => property.gradeABuilder === true || property.builderGrade === "A");
      }
    }
    if (appliedFilters.price === "under50") {
      result = result.filter((property) => Number(property.price) < 5000000);
    } else if (appliedFilters.price === "50to80") {
      result = result.filter((property) => Number(property.price) >= 5000000 && Number(property.price) <= 8000000);
    } else if (appliedFilters.price === "over80") {
      result = result.filter((property) => Number(property.price) > 8000000);
    }
    if (appliedFilters.minBudget !== "") {
      result = result.filter((property) => Number(property.price) >= Number(appliedFilters.minBudget));
    }
    if (appliedFilters.maxBudget !== "") {
      result = result.filter((property) => Number(property.price) <= Number(appliedFilters.maxBudget));
    }
    if (appliedFilters.possessionYear) {
      result = result.filter((property) =>
        String(property.possessionYear || property.possessionDate || "").includes(appliedFilters.possessionYear)
      );
    }
    if (appliedFilters.minArea !== "") {
      result = result.filter((property) => Number(property.area) >= Number(appliedFilters.minArea));
    }
    if (appliedFilters.maxArea !== "") {
      result = result.filter((property) => Number(property.area) <= Number(appliedFilters.maxArea));
    }
    if (appliedFilters.amenities.length) {
      result = result.filter((property) => {
        const propertyAmenities = Array.isArray(property.amenities) ? property.amenities.map((a) => String(a).toLowerCase()) : [];
        return appliedFilters.amenities.every((amenity) => propertyAmenities.includes(amenity.toLowerCase()));
      });
    }
    if (sortOrder === "lowToHigh") result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    if (sortOrder === "highToLow") result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    return result;
  }, [properties, savedSearch, appliedFilters, sortOrder, isRent, isCommercial, commercialFilterValues]);

  function toggleFavorite(id) {
    setFavorites((previous) => previous.includes(id)
      ? previous.filter((item) => item !== id) : [...previous, id]);
  }

  function toggleBHK(bhk) {
    setSelectedBHK((previous) => previous.includes(bhk)
      ? previous.filter((item) => item !== bhk) : [...previous, bhk]);
  }

  function toggleApartmentType(type) {
    setApartmentTypes((previous) => previous.includes(type)
      ? previous.filter((item) => item !== type) : [...previous, type]);
  }

  function toggleAmenity(amenity) {
    setAmenities((previous) => previous.includes(amenity)
      ? previous.filter((item) => item !== amenity) : [...previous, amenity]);
  }

  function updateRentFilter(key, value) {
    setRentFilterValues((previous) => ({ ...previous, [key]: value }));
  }

  function toggleRentFilter(key, value) {
    setRentFilterValues((previous) => {
      const current = Array.isArray(previous[key]) ? previous[key] : [];
      return { ...previous, [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value] };
    });
  }

  function updateCommercialFilter(key, value) {
  setCommercialFilterValues((previous) => ({
    ...previous,
    [key]: value,
  }));
}

function toggleCommercialFilter(key, value) {
  setCommercialFilterValues((previous) => {
    const current = Array.isArray(previous[key]) ? previous[key] : [];

    return {
      ...previous,
      [key]: current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    };
  });
}

  function applyFilters() {
    setAppliedFilters({
      type: selectedType,
      apartmentTypes: [...apartmentTypes],
      bhk: [...selectedBHK],
      status: selectedStatus,
      price: selectedPrice,
      minBudget,
      maxBudget,
      possessionYear,
      minArea,
      maxArea,
      amenities: [...amenities],
      builder: builderOnly,
      gradeABuilders,
      rentSubtype: selectedRentSubtype,
      tenantType: selectedTenantType,
      roomType: selectedRoomType,
      rentFilters: { ...rentFilterValues },
      commercialFilters: { ...commercialFilterValues },
    });
  }

  // Apply every sidebar change immediately. This does not reload the page
  // or make another API request; it only updates the local result filters.
  useEffect(() => {
    applyFilters();
  }, [
    selectedType, apartmentTypes, selectedBHK, selectedStatus, selectedPrice,
    minBudget, maxBudget, possessionYear, minArea, maxArea, amenities,
    builderOnly, gradeABuilders, selectedRentSubtype, selectedTenantType,
    selectedRoomType, rentFilterValues, commercialFilterValues,
  ]);

  function resetFilters() {
  if (isCommercial) {
    setCommercialFilterValues({
      propertyTypes: [],
      rentRange: [0, 500000],
      builtUpArea: [0, 50000],
      furnishing: [],
      buildingTypes: [],
      availability: [],
      parking: [],
      showOnlyPhotos: false,
      removeSeen: false,
      amenities: [],
      floors: [],
      customFloor: "",
      propertyAge: "",
    });

    setAppliedFilters((previous) => ({
      ...previous,
      commercialFilters: {
        propertyTypes: [],
        rentRange: [0, 500000],
        builtUpArea: [0, 50000],
        furnishing: [],
        buildingTypes: [],
        availability: [],
        parking: [],
        showOnlyPhotos: false,
        removeSeen: false,
        amenities: [],
        floors: [],
        customFloor: "",
        propertyAge: "",
      },
    }));

    return;
  }

  setSelectedType("Residential");
  setApartmentTypes([]);
  setSelectedBHK([]);
  setSelectedStatus("");
  setSelectedPrice("all");
  setMinBudget("");
  setMaxBudget("");
  setPossessionYear("");
  setMinArea("");
  setMaxArea("");
  setAmenities([]);
  setBuilderOnly(false);
  setGradeABuilders(false);
  setSelectedRentSubtype("Full House");
  setSelectedTenantType("");
  setSelectedRoomType("");

  setRentFilterValues({
    bhk: [],
    rentRange: null,
    availability: "",
    preferredTenants: [],
    propertyTypes: [],
    furnishing: [],
    parking: [],
    visitWithinTwoDays: false,
    leaseOnly: false,
    builtUpArea: [0, 5000],
    propertyAge: "",
    bathrooms: "",
    floors: [],
    showOnly: [],
    removeSeen: false,
    pgFor: "Anyone",
    roomTypes: [],
    preferredFor: [],
    foodIncluded: [],
    attachedBathroom: false,
    flatmateRoomType: [],
    tenantGender: "",
  });

  setAppliedFilters({
    type: "Residential",
    apartmentTypes: [],
    bhk: [],
    status: "",
    price: "all",
    minBudget: "",
    maxBudget: "",
    possessionYear: "",
    minArea: "",
    maxArea: "",
    amenities: [],
    builder: false,
    gradeABuilders: false,
    rentSubtype: "Full House",
    tenantType: "",
    roomType: "",
  });
}

  function contactOwner(property) {
    const token = localStorage.getItem("nobrokerToken");
    if (!token || !loggedInUser) {
      onRequestLogin?.("", () => showOwnerSchedule(property));
      return;
    }
    showOwnerSchedule(property);
  }

  function showOwnerSchedule(property) {
    setScheduleProperty(property);
    setScheduleDateOffset(0);
    const firstDate = new Date();
    firstDate.setHours(0, 0, 0, 0);
    firstDate.setDate(firstDate.getDate() + 1);
    setSelectedScheduleDate(firstDate.toDateString());
    setSchedulePeriod("Morning");
    setSelectedScheduleSlot("");
    setShowScheduleModal(true);
  }

  const scheduleDates = Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + 1 + scheduleDateOffset + index);
    return date;
  });
  const scheduleSlots = {
    Morning: ["09:00 AM - 10:00 AM", "10:00 AM - 11:00 AM", "11:00 AM - 12:00 PM"],
    Afternoon: ["12:00 PM - 01:00 PM", "01:00 PM - 02:00 PM", "02:00 PM - 03:00 PM", "03:00 PM - 04:00 PM", "04:00 PM - 05:00 PM"],
    Evening: ["05:00 PM - 06:00 PM", "06:00 PM - 07:00 PM", "07:00 PM - 08:00 PM"],
  };

  function confirmScheduleVisit() {
    if (!scheduleProperty || !selectedScheduleSlot) return;
    const selectedDate = selectedScheduleDate ? new Date(selectedScheduleDate) : scheduleDates[0];
    const visit = {
      property: scheduleProperty,
      date: Number.isNaN(selectedDate.getTime()) ? scheduleDates[0] : selectedDate,
      slot: selectedScheduleSlot,
    };
    const propertyId = String(scheduleProperty._id || scheduleProperty.id);
    const nextScheduledVisits = {
      ...scheduledVisits,
      [propertyId]: {
        date: visit.date.toISOString(),
        slot: visit.slot,
      },
    };
    setScheduledVisits(nextScheduledVisits);
    setShowScheduleModal(false);
    setScheduleProperty(null);
  }

  const isLoggedIn = Boolean(
    localStorage.getItem("nobrokerToken") && loggedInUser
  );

  function renderScheduledVisitStatus(propertyId) {
    const scheduled = scheduledVisits[String(propertyId)];
    if (!scheduled) return null;
    const visitEndTime = getScheduledVisitEndTime(scheduled);
    if (visitEndTime !== null && visitEndTime <= Date.now()) return null;
    const visitDate = new Date(scheduled.date);
    const formattedDate = Number.isNaN(visitDate.getTime())
      ? ""
      : visitDate.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
    return (
      <Box className="commercial-rent-owner-footer property-visit-status">
        <Typography className="commercial-rent-owner-availability property-visit-status-text">
          <CalendarMonth sx={{ fontSize: 18, verticalAlign: "middle", mr: 0.75 }} />
          Meeting is scheduled{formattedDate ? ` for ${formattedDate}` : ""} · {scheduled.slot}
        </Typography>
      </Box>
    );
  }

  function openLoginFromResults() {
    onRequestLogin?.();
  }

  function handleResultsLogout() {
    localStorage.removeItem("nobrokerToken");
    localStorage.removeItem("nobrokerUser");
    setLoggedInUser(null);
    setShowProfileMenu(false);
    onLogout?.();
  }

  const pinkButtonSx = {
    backgroundColor: PINK, color: "#fff", textTransform: "none",
    fontWeight: 700, borderRadius: "5px", boxShadow: "none",
    "&:hover": { backgroundColor: "#d41457", boxShadow: "none" },
  };

  const sectionTitle = (title, key) => (
    <Box
      onClick={() => setExpandedSections((old) => ({ ...old, [key]: !old[key] }))}
      sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", mb: 1.5 }}
    >
      <Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, color: "#3c3c3c" }}>{title}</Typography>
      <KeyboardArrowDown sx={{ color: "#8993a0", transform: expandedSections[key] ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
    </Box>
  );

  return (
    <Box className={`properties-page ${viewMode === "map" ? "listing-map-active" : "listing-list-active"}`} sx={{ minHeight: "100vh" }}>
      <Box
        className="properties-sticky-header"
        sx={{ position: "sticky", top: 0, zIndex: 1000, backgroundColor: "#fff" }}
      >
        {/* Same navbar structure and CSS classes as the homepage */}
        <Box
          component="header"
          className="navbar"
          sx={{ position: "relative", top: "auto" }}
        >
          <a className="logo" href="/" aria-label="NoBroker home">
            <img
              src="/images/nb_logo_new_trans.svg"
              alt="NoBroker"
              className="nobroker-logo-image"
            />
          </a>

          <nav className="nav-actions">

  {/* Pay Tuition Fee - same as homepage */}
  <button className="pay-tuition-fee" type="button">
    <img
      src="https://assets.nobroker.in/nb-new/public/payrent.png"
      alt=""
      className="pay-tuition-fee-icon"
    />

    <span className="pay-tuition-fee-divider"></span>

    <span className="pay-tuition-fee-text">
      Pay Tuition Fee
    </span>
  </button>

  <button
    className="post-button"
              type="button"
              onClick={onPostProperty}
            >
              <span>Post Your Property</span>
              
            </button>

            {isLoggedIn ? (
              <div className="nb-user-wrapper">
                <button
                  className="nb-user-button"
                  type="button"
                  onClick={() => setShowProfileMenu((previous) => !previous)}
                  aria-expanded={showProfileMenu}
                >
                  <span className="nb-user-avatar">
                    <UserRound size={18} />
                  </span>
                  <span>
                    {loggedInUser?.name ||
                      loggedInUser?.fullName ||
                      "Nisarga"}
                  </span>
                  <LucideChevronDown size={16} />
                </button>

                {showProfileMenu && (
                  <div className="nb-user-dropdown">
                    {[
                      "Profile",
                      "My Chats",
                      "My Residential Plan",
                      "My Commercial Plan",
                      "My Dashboard",
                      "My Listing",
                      "My Rental Agreements",
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        {item}
                      </button>
                    ))}
                    <button
                      className="nb-signout"
                      type="button"
                      onClick={handleResultsLogout}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  className="nav-link"
                  type="button"
                  onClick={openLoginFromResults}
                >
                  Sign up
                </button>
                <button
                  className="nav-link"
                  type="button"
                  onClick={openLoginFromResults}
                >
                  Log in
                </button>
              </>
            )}

            <IconButton
              className="properties-wishlist-button"
              aria-label="Wishlist"
              title="Wishlist"
              onClick={() => {
                if (favorites.length === 0) {
                  window.alert("Your wishlist is empty. Tap the heart on a property card to save it.");
                } else {
                  window.alert(`You have ${favorites.length} saved ${favorites.length === 1 ? "property" : "properties"}.`);
                }
              }}
              sx={{
                width: 38,
                height: 38,
                color: "#555",
                flexShrink: 0,
                "&:hover": { color: "#fd3752", backgroundColor: "transparent" },
              }}
            >
              <FavoriteBorder sx={{ fontSize: 23 }} />
            </IconButton>

            <div className="menu-wrapper">
              <button
                className="menu-button"
                type="button"
                onClick={() => setShowMenu((previous) => !previous)}
                aria-expanded={showMenu}
              >
                {showMenu ? <LucideX size={23} /> : <LucideMenu size={23} />}
                <span>Menu</span>
              </button>

              {showMenu && (
                <div className="menu-dropdown">
                  <button type="button" onClick={openLoginFromResults}>
                    Login / Sign up
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMenu(false)}
                  >
                    Pay Tuition Fee
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMenu(false)}
                  >
                    Home Interiors
                  </button>
                </div>
              )}
            </div>
          </nav>
        </Box>

        <Box className="results-search-toolbar">
          <Paper className="results-search-control" elevation={0}>
            <Search className="results-search-leading-icon" />
            <Box className="results-search-values">
              {searchMode === "location" ? (
                <>
                  {headerLocalities.map((locality) => <Chip key={locality} label={locality} onDelete={() => setHeaderLocalities((old) => old.filter((item) => item !== locality))} deleteIcon={<Close sx={{ color: "#fff !important", fontSize: "16px !important" }} />} className="results-locality-chip" />)}
                  <TextField value={headerLocalityInput} onChange={(e) => setHeaderLocalityInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && headerLocalityInput.trim() && headerLocalities.length < 3 && !headerLocalities.includes(headerLocalityInput.trim())) { setHeaderLocalities((old) => [...old, headerLocalityInput.trim()]); setHeaderLocalityInput(""); } }} placeholder={headerLocalities.length ? "Add more..." : "Search localities, societies or landmarks"} variant="standard" InputProps={{ disableUnderline: true }} inputProps={{ "aria-label": "Search localities", style: { fontSize: 16, minWidth: 150 } }} sx={{ flex: 1, minWidth: 140 }} />
                </>
              ) : (
                <TextField value={metroQuery} onChange={(e) => setMetroQuery(e.target.value)} placeholder={'Select "Metro stations or Lines"'} variant="standard" InputProps={{ disableUnderline: true }} inputProps={{ "aria-label": "Search metro stations or lines" }} sx={{ flex: 1, minWidth: 140, "& input": { fontSize: 17 } }} />
              )}
            </Box>
            <Box className="results-mode-switch">
              <Button onClick={() => { setSearchMode("location"); setShowLocationPanel((v) => !v); setShowMetroPanel(false); }} className={searchMode === "location" ? "active" : ""}>Location</Button>
              <Button onClick={() => { setSearchMode("metro"); setShowMetroPanel((v) => !v); setShowLocationPanel(false); }} className={searchMode === "metro" ? "active" : ""}>Metro</Button>
            </Box>
            <Button className="results-search-submit" onClick={() => {
              if (searchMode === "location") {
                const value = (headerLocalityInput || locationQuery).trim();
                if (value && headerLocalities.length < 3 && !headerLocalities.includes(value)) setHeaderLocalities((old) => [...old, value]);
                setHeaderLocalityInput("");
                setLocationQuery("");
              } else if (selectedMetroStations.length) {
                setHeaderLocalities((old) => [...new Set([...old, ...selectedMetroStations])].slice(0, 3));
              }
              setShowMetroPanel(false);
              setShowLocationPanel(false);
            }}>Search</Button>
          </Paper>
          <Paper elevation={0} className="results-view-switch">
            <Button onClick={() => { setViewMode("list"); setShowMetroPanel(false); setShowLocationPanel(false); }} startIcon={<FormatListBulleted />} className={viewMode === "list" ? "active" : ""}>List</Button>
            <Button onClick={() => { setViewMode("map"); setShowMetroPanel(false); setShowLocationPanel(false); }} startIcon={<LocationOn />} className={viewMode === "map" ? "active" : ""}>Map</Button>
          </Paper>
        </Box>
        {showMetroPanel && (
          <>
            <Box className="metro-panel-backdrop" onClick={() => setShowMetroPanel(false)} />
            <Paper className="metro-selection-panel" elevation={8}>
              <Typography className="metro-panel-title">Search along Metro</Typography>
              <Typography className="metro-panel-subtitle">Choose stations to discover nearby properties</Typography>
              <TextField fullWidth value={metroQuery} onChange={(e) => setMetroQuery(e.target.value)} placeholder={'Search "Metro Stations or Lines"'} size="small" InputProps={{ startAdornment: <Search sx={{ color: "#9aa1aa", mr: 1 }} /> }} className="metro-search-input" />
              <Typography className="metro-lines-label">Lines</Typography>
              <Box className="metro-lines-list">
                {[
                  { name: "Purple Line", color: "#963ff0", route: "Whitefield (Kadugodi) ↔ Challaghatta", stations: ["Whitefield (Kadugodi)", "Hopefarm Channasandra", "Kadugodi Tree Park", "Pattandur Agrahara", "Sri Sathya Sai Hospital", "Nallur Halli", "Seetharamapalya", "Hoodi", "Garudacharpalya", "Mahadevapura", "KR Puram", "Baiyappanahalli", "MG Road", "Majestic", "Vijayanagar", "Kengeri", "Challaghatta"] },
                  { name: "Green Line", color: "#50b653", route: "Madavara ↔ Silk Institute", stations: ["Madavara", "Nagasandra", "Jalahalli", "Yeshwanthpur", "Sandal Soap Factory", "Mantri Square Sampige Road", "Majestic", "Chickpete", "Lalbagh", "Jayanagar", "Rashtreeya Vidyalaya Road", "Banashankari", "Silk Institute"] },
                  { name: "Yellow Line", color: "#f5c32e", route: "RV Road ↔ Bommasandra", stations: ["Rashtreeya Vidyalaya Road", "Ragigudda", "Jayadeva Hospital", "BTM Layout", "Central Silk Board", "Bommanahalli", "Hongasandra", "Kudlu Gate", "Singasandra", "Hosa Road", "Beratena Agrahara", "Electronic City", "Bommasandra"] },
                ].map((line) => {
                  const matches = !metroQuery || `${line.name} ${line.route} ${line.stations.join(" ")}`.toLowerCase().includes(metroQuery.toLowerCase());
                  if (!matches) return null;
                  const expanded = expandedMetroLine === line.name;
                  return <Box className="metro-line-block" key={line.name}>
                    <Button className="metro-line-row" onClick={() => setExpandedMetroLine(expanded ? "" : line.name)}>
                      <span className="metro-line-color" style={{ background: line.color }} />
                      <span className="metro-line-copy"><strong>{line.name}</strong><small>{line.route}</small></span>
                      <ChevronRight className={expanded ? "expanded" : ""} />
                    </Button>
                    {expanded && <Box className="metro-stations-list">{line.stations.filter((station) => !metroQuery || station.toLowerCase().includes(metroQuery.toLowerCase()) || line.name.toLowerCase().includes(metroQuery.toLowerCase())).map((station) => <FormControlLabel key={station} control={<Checkbox size="small" checked={selectedMetroStations.includes(station)} onChange={() => setSelectedMetroStations((old) => old.includes(station) ? old.filter((x) => x !== station) : [...old, station])} />} label={station} />)}</Box>}
                  </Box>;
                })}
              </Box>
              <Button fullWidth className="metro-close-button" onClick={() => setShowMetroPanel(false)}>Close</Button>
            </Paper>
          </>
        )}
        {showLocationPanel && <Paper className="location-selection-panel" elevation={8}><Typography fontWeight={700} mb={1}>Search by Location</Typography><TextField fullWidth size="small" value={locationQuery} onChange={(e) => setLocationQuery(e.target.value)} placeholder="Enter locality, society or landmark" onKeyDown={(e) => { if (e.key === "Enter" && locationQuery.trim() && headerLocalities.length < 3) { setHeaderLocalities((old) => [...old, locationQuery.trim()]); setLocationQuery(""); setShowLocationPanel(false); } }} /><Typography className="location-panel-hint">Add up to 3 localities to your search</Typography></Paper>}
      </Box>

      <Container maxWidth={false} className={`properties-main ${viewMode === "map" ? "map-mode-active" : ""}`} sx={{ width: "min(1800px, 98%)", mx: "auto", py: viewMode === "map" ? 0 : 2.5, px: "0 !important" }}>
        {viewMode === "map" && <Box className="results-map-screen">
          <iframe key={mapProvider} title="Properties map" className="results-map-iframe" src={mapProvider === "osm" ? "https://www.openstreetmap.org/export/embed.html?bbox=77.30%2C12.78%2C77.95%2C13.20&layer=mapnik" : `https://www.google.com/maps?q=${encodeURIComponent(`${headerLocalities.join(", ") || savedSearch?.city || "Bengaluru"}, Karnataka, India`)}&z=12&output=embed`} loading="eager" referrerPolicy="no-referrer-when-downgrade" />
          <button type="button" className="listing-map-switch" onClick={() => setMapProvider(p => p === "osm" ? "google" : "osm")}>Switch to {mapProvider === "osm" ? "Google Maps" : "OpenStreetMap"}</button><Box className="map-results-panel"><Typography className="map-results-heading"><strong>{filteredProperties.length > 299 ? "299+" : filteredProperties.length}</strong> Properties Without Brokerage found</Typography>
            <Box className="map-results-grid">{filteredProperties.map((property) => <Paper key={property._id || property.id} className="map-property-card" elevation={2}>
              <Box className="map-property-image"><ListingGallery property={property} category={isCommercial ? "commercial" : isRent ? "rent" : "buy"} prefix="map-property" /></Box>
              <Box className="map-property-copy"><Typography className="map-property-title">{property.title || property.propertyTitle || property.bhkType || "Property"}</Typography><Typography className="map-property-price">{formatPriceShort(property.price)}</Typography><Typography className="map-property-locality"><LocationOn fontSize="inherit" /> {property.locality || property.area || property.city || "Bengaluru"}</Typography><Button fullWidth onClick={() => contactOwner(property)}>Contact Owner</Button></Box>
            </Paper>)}</Box>
          </Box>
        </Box>}
        <Box className="properties-breadcrumb">
          <LocationOn sx={{ fontSize: 17 }} />
          <Breadcrumbs separator={<ChevronRight sx={{ fontSize: 15 }} />} aria-label="breadcrumb" sx={{ fontSize: 13, color: MUTED, "& a": { color: "inherit" } }}>
            <Link href="/" underline="hover">Home</Link>
            <Typography color="inherit" fontSize={13}>Properties</Typography>
            <Typography color="inherit" fontSize={13}>{savedSearch?.city || "Bangalore"}</Typography>
            {savedSearch?.localities?.length > 0 && <Typography color="inherit" fontSize={13}>{savedSearch.localities.join(", ")}</Typography>}
          </Breadcrumbs>
        </Box>

        <Grid container spacing={2} alignItems="flex-start" className="properties-layout" sx={{ display: viewMode === "list" ? undefined : "none" }}>
          <Grid item xs={12} md={3} lg={2.4} className="properties-sidebar-grid" sx={{ minWidth: 0 }}>
            <Paper className="properties-sidebar" elevation={0}>
              <Box className="sidebar-heading">
                <Typography component="h2" sx={{ fontSize: 20, fontWeight: 600, color: "#333" }}>APPLY FILTERS</Typography>
                <Button size="small" onClick={resetFilters} startIcon={<Refresh sx={{ fontSize: 17 }} />} sx={{ minWidth: 0, p: 0, color: "#657184", fontSize: 14, textTransform: "none" }}>Reset</Button>
              </Box>

              <Tabs
                value={activeFilterTab}
                onChange={(_, value) => setActiveFilterTab(value)}
                variant="fullWidth"
                sx={{
                  borderBottom: "1px solid #eee",
                  "& .MuiTab-root": { textTransform: "none", minHeight: 62, fontWeight: 600, color: "#737d8c", fontSize: 15 },
                  "& .Mui-selected": { color: `${isRent || isCommercial ? RENT_GREEN : PINK} !important` },
                  "& .MuiTabs-indicator": { backgroundColor: isRent || isCommercial ? RENT_GREEN : PINK, height: 3 },
                }}
              >
                <Tab
  label={isRent || isCommercial ? "Filters" : <Box sx={{ display: "flex", alignItems: "center", gap: .7 }}>Essentials<Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#20c778" }} /></Box>}
/>
<Tab
  label={
    isCommercial
      ? "Premium Filters"
      : isRent && selectedRentSubtype === "Full House"
        ? "Premium Filters"
        : isRent
          ? ""
          : "Preferences"
  }
  disabled={isRent && selectedRentSubtype !== "Full House"}
/>
              </Tabs>

              <Box sx={{ maxHeight: { xs: "none", md: "calc(100vh - 260px)" }, overflowY: { xs: "visible", md: "auto" }, scrollbarWidth: "thin", "&::-webkit-scrollbar": { width: 7 }, "&::-webkit-scrollbar-thumb": { background: "#c7cbd1", borderRadius: 5 } }}>
                {activeFilterTab === 0 || isRent || isCommercial ? (
                  <>
                    {isCommercial ? (
  <CommercialSidebarFilters
    values={commercialFilterValues}
    update={updateCommercialFilter}
    toggle={toggleCommercialFilter}
    premium={activeFilterTab === 1}
  />
) : isRent ? (
                      <RentSidebarFilters
                        subtype={selectedRentSubtype}
                        values={rentFilterValues}
                        selectedBHK={selectedBHK}
                        setSelectedBHK={setSelectedBHK}
                        toggleBHK={toggleBHK}
                        update={updateRentFilter}
                        toggle={toggleRentFilter}
                        expandedSections={expandedSections}
                        sectionTitle={sectionTitle}
                        premium={activeFilterTab === 1}
                      />
                    ) : (
                    <>
                    <Box className="filter-section">
                      {sectionTitle("Property Type", "propertyType")}
                      {expandedSections.propertyType && (
                        <Stack spacing={1.3}>
                          {[
                            { label: "Apartment", icon: <Apartment /> },
                            { label: "Villa", icon: <Villa /> },
                            { label: "Plot", icon: <Landscape /> },
                          ].map((item) => (
                            <Box key={item.label} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                              <Stack direction="row" alignItems="center" spacing={1.2}>
                                <Box sx={{ width: 42, height: 42, display: "grid", placeItems: "center", borderRadius: 2, color: "#7c8ca5", bgcolor: "#f1f5f9", "& svg": { fontSize: 23 } }}>{item.icon}</Box>
                                <Typography sx={{ color: "#555", fontSize: 14 }}>{item.label}</Typography>
                              </Stack>
                              <Checkbox size="small" checked={apartmentTypes.includes(item.label)} onChange={() => toggleApartmentType(item.label)} sx={{ color: "#c6c9cd", "&.Mui-checked": { color: PINK } }} />
                            </Box>
                          ))}
                        </Stack>
                      )}
                    </Box>

                    <Box className="filter-section">
                      {sectionTitle("BHK Type", "bhk")}
                      {expandedSections.bhk && (
                        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 1 }}>
                          {BHK_OPTIONS.map((bhk) => {
                            const checked = selectedBHK.includes(bhk);
                            return <Button key={bhk} onClick={() => toggleBHK(bhk)} variant="outlined" sx={{ minWidth: 0, minHeight: 54, px: .5, borderRadius: 2, borderColor: checked ? "#159b91" : "#e4e5e7", bgcolor: checked ? "#e0f4f2" : "#fff", color: checked ? "#158d85" : "#555", fontWeight: checked ? 700 : 400, textTransform: "none", fontSize: 13, "&:hover": { borderColor: "#159b91", bgcolor: "#eef9f8" } }}>{bhk}</Button>;
                          })}
                        </Box>
                      )}
                    </Box>

                    <Box className="filter-section">
                      {sectionTitle("Set Budget", "budget")}
                      {expandedSections.budget && (
                        <>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <TextField size="small" type="number" value={minBudget} onChange={(e) => setMinBudget(e.target.value)} placeholder="Min (₹)" inputProps={{ min: 0 }} sx={{ minWidth: 0, flex: 1, "& input": { fontSize: 13, p: 1.2 } }} />
                            <Typography color="text.secondary">to</Typography>
                            <TextField size="small" type="number" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)} placeholder="Max (₹)" inputProps={{ min: 0 }} sx={{ minWidth: 0, flex: 1, "& input": { fontSize: 13, p: 1.2 } }} />
                          </Stack>
                          <FormControl fullWidth size="small" sx={{ mt: 1.5 }}>
                            <Select value={selectedPrice} onChange={(e) => setSelectedPrice(e.target.value)} displayEmpty sx={{ fontSize: 13, "& .MuiSelect-select": { py: 1.2 } }}>
                              <MenuItem value="all">Any price</MenuItem><MenuItem value="under50">Below ₹50 lakh</MenuItem><MenuItem value="50to80">₹50–80 lakh</MenuItem><MenuItem value="over80">Above ₹80 lakh</MenuItem>
                            </Select>
                          </FormControl>
                        </>
                      )}
                    </Box>

                    <Box className="filter-section">
                      {sectionTitle("Property Status", "status")}
                      {expandedSections.status && (
                        <FormControl fullWidth size="small">
                          <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} displayEmpty sx={{ fontSize: 13, "& .MuiSelect-select": { py: 1.2 } }}>
                            <MenuItem value="">Any status</MenuItem><MenuItem value="Ready to Move">Ready to Move</MenuItem><MenuItem value="Under Construction">Under Construction</MenuItem>
                          </Select>
                        </FormControl>
                      )}
                    </Box>

                    <Box className="filter-section">
                      {sectionTitle("Possession Year", "possession")}
                      {expandedSections.possession && (
                        <FormControl fullWidth size="small">
                          <Select value={possessionYear} onChange={(e) => setPossessionYear(e.target.value)} displayEmpty sx={{ fontSize: 13, "& .MuiSelect-select": { py: 1.2 } }}>
                            <MenuItem value="">Any possession year</MenuItem>
                            {["2026", "2027", "2028", "2029", "2030", "2031"].map((year) => <MenuItem key={year} value={year}>{year}</MenuItem>)}
                          </Select>
                        </FormControl>
                      )}
                    </Box>
                    </>
                    )}
                  </>
                ) : (
                  <>
                    <Box className="filter-section">
                      {sectionTitle("Property Type", "propertyType")}
                      {expandedSections.propertyType && (
                        <RadioGroup value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                          {[["Residential", "Residential"], ["Commercial", "Commercial"]].map(([value, label]) => <FormControlLabel key={value} value={value} control={<Radio size="small" sx={{ "&.Mui-checked": { color: PINK } }} />} label={label} sx={{ "& .MuiFormControlLabel-label": { fontSize: 14 } }} />)}
                        </RadioGroup>
                      )}
                    </Box>
                    <Box className="filter-section">
                      {sectionTitle("Carpet Area (sq.ft.)", "area")}
                      {expandedSections.area && <Stack direction="row" spacing={1}><TextField size="small" type="number" value={minArea} onChange={(e) => setMinArea(e.target.value)} placeholder="Min area" sx={{ minWidth: 0, flex: 1, "& input": { fontSize: 13, p: 1.2 } }} /><TextField size="small" type="number" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} placeholder="Max area" sx={{ minWidth: 0, flex: 1, "& input": { fontSize: 13, p: 1.2 } }} /></Stack>}
                    </Box>
                    <Box className="filter-section">
                      {sectionTitle("Amenities", "amenities")}
                      {expandedSections.amenities && <Stack spacing={.3}>{AMENITIES.map((item) => <FormControlLabel key={item.label} control={<Checkbox size="small" checked={amenities.includes(item.label)} onChange={() => toggleAmenity(item.label)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Stack direction="row" spacing={1} alignItems="center"><Box sx={{ color: "#7c8ca5", display: "flex" }}>{item.icon}</Box><Typography fontSize={13}>{item.label}</Typography></Stack>} sx={{ ml: 0, "& .MuiFormControlLabel-label": { fontSize: 13 } }} />)}</Stack>}
                    </Box>
                    <Box className="filter-section">
                      <Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, mb: 1 }}>Builder Preferences</Typography>
                      <FormControlLabel control={<Checkbox size="small" checked={builderOnly} onChange={(e) => setBuilderOnly(e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>New Builder Projects</Typography>} sx={{ ml: 0 }} />
                      <FormControlLabel control={<Checkbox size="small" checked={gradeABuilders} onChange={(e) => setGradeABuilders(e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>Grade A Builders</Typography>} sx={{ ml: 0 }} />
                    </Box>
                  </>
                )}
              </Box>

            </Paper>
          </Grid>

          <Grid item xs={12} md={6} lg={7.2} className="properties-results-grid" sx={{ minWidth: 0 }}>
            <Box className="properties-results">
              <Box className="properties-heading">
                <Box>
                  <Typography component="p" className="properties-eyebrow">NO BROKERAGE. MORE CHOICES.</Typography>
                  <Typography component="h1" sx={{ color: "#24354a", fontSize: { xs: 20, md: 24 }, lineHeight: 1.35, fontWeight: 700 }}>
                    {savedSearch?.localities?.length ? `Properties in ${savedSearch.localities.join(", ")}` : `Properties in ${savedSearch?.city || "Bangalore"}`}
                  </Typography>
                  <Typography component="p" className="properties-subheading">{loading ? "Finding properties for you..." : `${filteredProperties.length} properties found`}</Typography>
                </Box>
                <Paper elevation={0} className="properties-sort" sx={{ display: "flex", alignItems: "center", gap: .5, border: "1px solid #dfe6ee", borderRadius: "8px", px: 1 }}>
                  <Tune sx={{ fontSize: 18 }} />
                  <Select aria-label="Sort properties" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} variant="standard" disableUnderline sx={{ minWidth: 135, fontSize: 13, color: "#34465c", "& .MuiSelect-select": { py: 1.2 } }}>
                    <MenuItem value="default">Recommended</MenuItem><MenuItem value="lowToHigh">Price: Low to High</MenuItem><MenuItem value="highToLow">Price: High to Low</MenuItem>
                  </Select>
                </Paper>
              </Box>

              {loading && <Paper className="properties-message" elevation={0}><CircularProgress sx={{ color: PINK }} /><Typography>Loading properties...</Typography></Paper>}
              {!loading && error && <Alert severity="error" action={<Button color="inherit" size="small" onClick={() => window.location.reload()}>Try Again</Button>} sx={{ mb: 2 }}><Typography fontWeight={700}>Unable to load properties</Typography>{error}</Alert>}
              {!loading && !error && filteredProperties.length === 0 && <Paper className="properties-message" elevation={0}><Search sx={{ fontSize: 40 }} /><Typography component="h2" sx={{ fontSize: 20, fontWeight: 700, color: DARK }}>No properties found</Typography><Typography sx={{ maxWidth: 400, fontSize: 13 }}>No listings match these selections. Try resetting the filters or changing your search.</Typography><Stack direction={{ xs: "column", sm: "row" }} spacing={1}><Button variant="contained" onClick={resetFilters} sx={pinkButtonSx}>Reset Filters</Button><Button component="a" href="/" variant="outlined" sx={{ color: PINK, borderColor: PINK, textTransform: "none" }}>Modify Search</Button></Stack></Paper>}

              {!loading && !error && filteredProperties.map((property) => {
                const propertyId = property._id || property.id;
                const isFavorite = favorites.includes(propertyId);
                const propertyImage = getPropertyImage(property);
                const buyImageCandidate = property.image || property.images?.[0] || property.photos?.[0] || property.propertyImages?.[0] || property.gallery?.[0];
                const buyPropertyImage = typeof buyImageCandidate === "string"
                  ? buyImageCandidate
                  : buyImageCandidate?.url || buyImageCandidate?.imageUrl || buyImageCandidate?.src || propertyImage;
                const propertyImageCount = [property.images, property.photos, property.propertyImages, property.gallery]
                  .find((items) => Array.isArray(items))?.length || 1;
                return (
                  isRent ? (
                    <Card className="property-card rent-original-card" key={propertyId} elevation={0}><Box className="commercial-card-header"><Box className="commercial-card-heading-copy"><Typography className="commercial-card-title">{property.title || `${property.bhkType || "Flat"} For Rent In ${property.locality || property.city || "Bengaluru"}`}<IconButton aria-label="View property details" onClick={()=>window.location.href=`/?page=property-details&id=${encodeURIComponent(propertyId)}`}><OpenInNew fontSize="small"/></IconButton></Typography><Typography className="commercial-card-address">{[property.address,property.landmark,property.locality].filter(Boolean).join(", ")}</Typography></Box></Box>
                      <Box className="rent-card-price-strip">
                        <Box className="rent-card-price-cell">
                          <Typography className="rent-card-price-value">{formatPrice(property.price)} <span className="rent-card-included">+ <Handyman fontSize="small" /> Included</span></Typography>
                          <Typography className="rent-card-price-label">Rent</Typography>
                        </Box>
                        <Box className="rent-card-price-cell">
                          <Typography className="rent-card-price-value">{formatPrice(property.deposit ?? property.securityDeposit ?? property.securityAmount)}</Typography>
                          <Typography className="rent-card-price-label">Deposit</Typography>
                        </Box>
                        <Box className="rent-card-price-cell">
                          <Typography className="rent-card-price-value">{Number(property.builtUpArea ?? property.area ?? 0).toLocaleString("en-IN")} sqft</Typography>
                          <Typography className="rent-card-price-label">Builtup</Typography>
                        </Box>
                      </Box>

                      <Box className="rent-card-main-row">
                        <Box className="rent-card-image-column">
                          <Box className="rent-card-image-wrap">
<ListingGallery property={property} category="rent" prefix="rent-card" />
                          </Box>
                        </Box>

                        <Box className="rent-card-details-column">
                          <Box className="rent-card-details-grid">
                            <Box className="rent-card-detail"><img className="rent-card-detail-icon listing-reference-icon" src={icon_furnish} alt="" /><Box><Typography className="rent-card-detail-value">{property.furnishing || property.furnishingStatus || "Not Specified"}</Typography><Typography className="rent-card-detail-label">Furnishing</Typography></Box></Box>
                            <Box className="rent-card-detail"><img className="rent-card-detail-icon listing-reference-icon" src={icon_apartment} alt="" /><Box><Typography className="rent-card-detail-value">{property.bhkType || property.apartmentType || property.propertyType || "Apartment"}</Typography><Typography className="rent-card-detail-label">Apartment Type</Typography></Box></Box>
                            <Box className="rent-card-detail"><img className="rent-card-detail-icon listing-reference-icon" src={icon_tenants} alt="" /><Box><Typography className="rent-card-detail-value">{property.preferredTenants || property.tenantType || property.preferredTenant || "Anyone"}</Typography><Typography className="rent-card-detail-label">Preferred Tenants</Typography></Box></Box>
                            <Box className="rent-card-detail"><img className="rent-card-detail-icon listing-reference-icon" src={icon_calendar} alt="" /><Box><Typography className="rent-card-detail-value">{(property.availableFrom || property.availableDate) ? formatAvailabilityDate(property.availableFrom || property.availableDate) : (property.availability || property.propertyStatus || "Available Now")}</Typography><Typography className="rent-card-detail-label">Available From</Typography></Box></Box>
                          </Box>
                          <Stack className="rent-card-actions" direction="row" spacing={1}>
                            <Button variant="contained" className="rent-card-owner-button" onClick={() => contactOwner(property)}>Get Owner Details</Button>
                            <Tooltip title={isFavorite ? "Remove from favourites" : "Add to favourites"}><IconButton className="rent-card-heart-button" aria-label="Toggle favorite" onClick={() => toggleFavorite(propertyId)}>{isFavorite ? <Favorite /> : <FavoriteBorder />}</IconButton></Tooltip>
                          </Stack>
                        </Box>
                      </Box>
                      {renderScheduledVisitStatus(propertyId)}
                    </Card>
                  ) : (
                  isCommercialRent ? (
                    <Card className="property-card commercial-rent-original-card" key={propertyId} elevation={0}>
                      <Box className="commercial-card-header">
                        <Box className="commercial-card-heading-copy">
                          <Typography component="h2" className="commercial-card-title">
                            {property.title || `${property.propertyType || "Shop"} In ${property.locality || property.city || "Bangalore"} For Rent`}
                            <IconButton aria-label="View property details" className="commercial-card-open-button" onClick={() => { if (propertyId) window.location.href = `/?page=property-details&id=${encodeURIComponent(propertyId)}`; }}><OpenInNew /></IconButton>
                          </Typography>
                          <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} className="commercial-card-location-row">
                            <Typography className="commercial-card-locality">{property.locality || property.city || "Location not specified"}</Typography>
                            <Typography className="commercial-card-address">{[property.address, property.landmark, property.city].filter(Boolean).join(", ")}</Typography>
                            <Typography className="commercial-card-explore"><Explore sx={{ fontSize: 20 }} /> Explore Nearby</Typography>
                          </Stack>
                        </Box>
                        <Tooltip title="Report this property"><IconButton className="commercial-card-report-button" aria-label="Report this property" onClick={() => window.alert("Report this property") }><FlagOutlined /></IconButton></Tooltip>
                      </Box>
                      <Box className="commercial-rent-price-strip">
                        <Box className="commercial-rent-price-cell">
                          <Typography className="commercial-rent-price-value">{formatPriceShort(property.price)}</Typography>
                          <Typography className="commercial-rent-price-label">Rent</Typography>
                        </Box>
                        <Box className="commercial-rent-price-cell">
                          <Typography className="commercial-rent-price-value">{formatPriceShort(property.deposit ?? property.securityDeposit ?? property.securityAmount)}</Typography>
                          <Typography className="commercial-rent-price-label">Deposit</Typography>
                        </Box>
                        <Box className="commercial-rent-price-cell">
                          <Typography className="commercial-rent-price-value">{Number(property.builtUpArea ?? property.area ?? 0).toLocaleString("en-IN")} sqft</Typography>
                          <Typography className="commercial-rent-price-label">Built-up area</Typography>
                        </Box>
                      </Box>

                      <Box className="commercial-rent-main-row">
                        <Box className="commercial-rent-image-wrap">
<ListingGallery property={property} category="commercial" prefix="commercial-rent" />
                        </Box>

                        <Box className="commercial-rent-details-column">
                          <Box className="commercial-rent-details-grid">
                            <Box className="commercial-rent-detail">
                              <img className="commercial-rent-detail-icon listing-reference-icon" src={icon_office} alt="" />
                              <Box>
                                <Typography className="commercial-rent-detail-value">{property.propertyType || property.commercialPropertyType || property.title || "Office Space"}</Typography>
                                <Typography className="commercial-rent-detail-label">Property Type</Typography>
                              </Box>
                            </Box>
                            <Box className="commercial-rent-detail">
                              <img className="commercial-rent-detail-icon listing-reference-icon" src={icon_parking} alt="" />
                              <Box>
                                <Typography className="commercial-rent-detail-value">{property.parking || property.parkingType || property.carParking || "Not Specified"}</Typography>
                                <Typography className="commercial-rent-detail-label">Parking</Typography>
                              </Box>
                            </Box>
                            <Box className="commercial-rent-detail">
                              <img className="commercial-rent-detail-icon listing-reference-icon" src={icon_furnish} alt="" />
                              <Box>
                                <Typography className="commercial-rent-detail-value">{property.furnishing || property.furnishingStatus || "Not Specified"}</Typography>
                                <Typography className="commercial-rent-detail-label">Furnishing</Typography>
                              </Box>
                            </Box>
                            <Box className="commercial-rent-detail">
                              <img className="commercial-rent-detail-icon listing-reference-icon" src={icon_calendar} alt="" />
                              <Box>
                                <Typography className="commercial-rent-detail-value">{(property.availableFrom || property.availableDate) ? formatAvailabilityDate(property.availableFrom || property.availableDate) : (property.availability || "Not Specified")}</Typography>
                                <Typography className="commercial-rent-detail-label">Available From</Typography>
                              </Box>
                            </Box>
                          </Box>

                          <Stack className="commercial-rent-actions" direction="row" spacing={1}>
                            <Button variant="contained" className="commercial-rent-owner-button" onClick={() => contactOwner(property)}>
                              Get Owner Details
                            </Button>
                            <Tooltip title={isFavorite ? "Remove from favourites" : "Add to favourites"}>
                              <IconButton className="commercial-rent-heart-button" aria-label="Toggle favorite" onClick={() => toggleFavorite(propertyId)}>
                                {isFavorite ? <Favorite /> : <FavoriteBorder />}
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Box>
                      </Box>

                      {renderScheduledVisitStatus(propertyId) || (
                        <Box className="commercial-rent-owner-footer">
                          <Typography className="commercial-rent-owner-availability">
                            {property.ownerAvailabilityMessage || property.availabilityMessage || "Connect with the owner to know the availability."}
                          </Typography>
                          <Typography className="commercial-rent-start-chat" component="span">Start Chat</Typography>
                        </Box>
                      )}
                    </Card>
                  ) : (
                  isCommercial ? (
                    <Card className="property-card commercial-buy-original-card" key={propertyId} elevation={0}>
                      <Box className="commercial-card-header">
                        <Box className="commercial-card-heading-copy">
                          <Typography component="h2" className="commercial-card-title">
                            {property.title || `Commercial Property In ${property.locality || property.city || "Bangalore"} For Sale`}
                            <IconButton aria-label="View property details" className="commercial-card-open-button" onClick={() => { if (propertyId) window.location.href = `/?page=property-details&id=${encodeURIComponent(propertyId)}`; }}><OpenInNew /></IconButton>
                          </Typography>
                          <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} className="commercial-card-location-row">
                            <Typography className="commercial-card-locality">{property.locality || property.city || "Location not specified"}</Typography>
                            <Typography className="commercial-card-address">{[property.address, property.landmark, property.city].filter(Boolean).join(", ")}</Typography>
                            <Typography className="commercial-card-explore"><Explore sx={{ fontSize: 20 }} /> Explore Nearby</Typography>
                          </Stack>
                        </Box>
                        <Tooltip title="Report this property"><IconButton className="commercial-card-report-button" aria-label="Report this property" onClick={() => window.alert("Report this property") }><FlagOutlined /></IconButton></Tooltip>
                      </Box>

                      <Box className="commercial-buy-price-strip">
                        <Box className="commercial-buy-price-cell">
                          <Typography className="commercial-buy-price-value">{formatPriceShort(property.price)}</Typography>
                          <Typography className="commercial-buy-price-sub">{Number(property.builtUpArea ?? property.area ?? 0) > 0 ? `${Math.round(Number(property.price || 0) / Number(property.builtUpArea ?? property.area)).toLocaleString("en-IN")} / sq.ft.` : "Price on request"}</Typography>
                        </Box>
                        <Box className="commercial-buy-price-cell">
                          <Typography className="commercial-buy-price-value">{formatEstimatedEmi(property.price)}/Month</Typography>
                          <Typography className="commercial-buy-price-sub">Estimated EMI</Typography>
                        </Box>
                        <Box className="commercial-buy-price-cell">
                          <Typography className="commercial-buy-price-value">{Number(property.builtUpArea ?? property.area ?? 0).toLocaleString("en-IN")} sqft</Typography>
                          <Typography className="commercial-buy-price-sub">Builtup</Typography>
                        </Box>
                      </Box>

                      <Box className="commercial-buy-main-row">
                        <Box className="commercial-buy-image-wrap">
<ListingGallery property={property} category="commercial" prefix="commercial-buy" />
                        </Box>
                        <Box className="commercial-buy-details-column">
                          <Box className="commercial-buy-details-grid">
                            <Box className="commercial-buy-detail"><Apartment className="commercial-buy-detail-icon" /><Box><Typography className="commercial-buy-detail-value">{property.propertyType || property.commercialPropertyType || "Other business"}</Typography><Typography className="commercial-buy-detail-label">Property Type</Typography></Box></Box>
                            <Box className="commercial-buy-detail"><LocalParking className="commercial-buy-detail-icon" /><Box><Typography className="commercial-buy-detail-value">{property.parking || property.parkingType || "Not Specified"}</Typography><Typography className="commercial-buy-detail-label">Parking</Typography></Box></Box>
                            <Box className="commercial-buy-detail"><Handyman className="commercial-buy-detail-icon" /><Box><Typography className="commercial-buy-detail-value">{property.furnishing || property.furnishingStatus || "Not Specified"}</Typography><Typography className="commercial-buy-detail-label">Furnishing</Typography></Box></Box>
                            <Box className="commercial-buy-detail"><CalendarMonth className="commercial-buy-detail-icon" /><Box><Typography className="commercial-buy-detail-value">{(property.availableFrom || property.availableDate) ? formatAvailabilityDate(property.availableFrom || property.availableDate) : (property.availability || "Not Specified")}</Typography><Typography className="commercial-buy-detail-label">Available From</Typography></Box></Box>
                          </Box>
                          <Stack className="commercial-buy-actions" direction="row" spacing={1}>
                            <Button variant="contained" className="commercial-buy-owner-button" onClick={() => contactOwner(property)}>Get Owner Details</Button>
                            <Tooltip title={isFavorite ? "Remove from favourites" : "Add to favourites"}><IconButton className="commercial-buy-heart-button" aria-label="Toggle favorite" onClick={() => toggleFavorite(propertyId)}>{isFavorite ? <Favorite /> : <FavoriteBorder />}</IconButton></Tooltip>
                          </Stack>
                        </Box>
                      </Box>
                      {renderScheduledVisitStatus(propertyId)}
                    </Card>
                  ) : (
                    <Card className="property-card buy-original-card" key={propertyId} elevation={0}>
                      <Box className="buy-card-header">
                        <Box className="buy-card-heading-copy">
                          <Typography component="h2" className="buy-card-title">
                            {property.title || `${property.bhkType || "Residential"} Property For Sale In ${property.locality || property.city || "Bangalore"}`}
                            <IconButton
                              aria-label="View property details"
                              className="buy-card-open-button"
                              onClick={() => {
                                if (!propertyId) return;
                                window.location.href = `/?page=property-details&id=${encodeURIComponent(propertyId)}`;
                              }}
                            ><OpenInNew /></IconButton>
                          </Typography>
                          <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1} className="buy-card-location-row">
                            <Typography className="buy-card-locality">{property.locality || property.city || "Location not specified"}</Typography>
                            <Typography className="buy-card-address">{[property.address, property.landmark, property.city].filter(Boolean).join(", ")}</Typography>
                            <Typography className="buy-card-explore"><Explore sx={{ fontSize: 20 }} /> Explore Nearby</Typography>
                          </Stack>
                        </Box>
                        <Tooltip title="Report this property">
                          <IconButton className="buy-card-report-button" aria-label="Report this property" onClick={() => window.alert("Report this property") }>
                            <FlagOutlined />
                          </IconButton>
                        </Tooltip>
                      </Box>

                      <Box className="buy-card-price-strip">
                        <Box className="buy-card-price-icon"><Typography>₹</Typography></Box>
                        <Box className="buy-card-price-cell">
                          <Typography className="buy-card-price-value">{formatPriceShort(property.price)}</Typography>
                          <Typography className="buy-card-price-sub">{Number(property.builtUpArea ?? property.area ?? 0) > 0 && Number.isFinite(Number(property.price))
                            ? `${Math.round(Number(property.price) / Number(property.builtUpArea ?? property.area)).toLocaleString("en-IN")} per sq.ft.`
                            : "Price on request"}</Typography>
                        </Box>
                        <Box className="buy-card-price-cell">
                          <Typography className="buy-card-price-value">{formatEstimatedEmi(property.price)}/Month</Typography>
                          <Typography className="buy-card-price-sub">Estimated EMI</Typography>
                        </Box>
                        <Box className="buy-card-price-cell">
                          <Typography className="buy-card-price-value">{Number(property.builtUpArea ?? property.area ?? 0).toLocaleString("en-IN")} sqft</Typography>
                          <Typography className="buy-card-price-sub">Builtup</Typography>
                        </Box>
                      </Box>

                      <Box className="buy-card-main-row">
                        <Box className="buy-card-image-wrap">
<ListingGallery property={property} category="buy" prefix="buy-card" />
                        </Box>

                        <Box className="buy-card-details-column">
                          <Box className="buy-card-details-grid">
                            <Box className="buy-card-detail">
                              <Explore className="buy-card-detail-icon" />
                              <Box><Typography className="buy-card-detail-value">{property.facing || property.facingDirection || property.direction || "Not Specified"}</Typography><Typography className="buy-card-detail-label">Facing</Typography></Box>
                            </Box>
                            <Box className="buy-card-detail">
                              <img className="buy-card-detail-icon listing-reference-icon" src={icon_apartment} alt="" />
                              <Box><Typography className="buy-card-detail-value">{property.bhkType || property.apartmentType || "Apartment"}</Typography><Typography className="buy-card-detail-label">Apartment Type</Typography></Box>
                            </Box>
                            <Box className="buy-card-detail">
                              <Bathtub className="buy-card-detail-icon" />
                              <Box><Typography className="buy-card-detail-value">{property.bathrooms || property.bathroomCount || "Not Specified"}</Typography><Typography className="buy-card-detail-label">Bathrooms</Typography></Box>
                            </Box>
                            <Box className="buy-card-detail">
                              <img className="buy-card-detail-icon listing-reference-icon" src={icon_parking} alt="" />
                              <Box><Typography className="buy-card-detail-value">{property.parking || property.parkingType || "Not Specified"}</Typography><Typography className="buy-card-detail-label">Parking</Typography></Box>
                            </Box>
                          </Box>
                          <Stack className="buy-card-actions" direction="row" spacing={1}>
                            <Button variant="contained" className="buy-card-owner-button" onClick={() => contactOwner(property)}>Get Owner Details</Button>
                            <Tooltip title={isFavorite ? "Remove from favourites" : "Add to favourites"}>
                              <IconButton className="buy-card-heart-button" aria-label="Toggle favorite" onClick={() => toggleFavorite(propertyId)}>
                                {isFavorite ? <Favorite /> : <FavoriteBorder />}
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Box>
                      </Box>
                      {renderScheduledVisitStatus(propertyId)}
                    </Card>
                  )
                  )
                  )
                );
              })}
            </Box>
          </Grid>

          <Grid item xs={12} md={3} lg={2.4} className="properties-right-sidebar-grid" sx={{ minWidth: 0 }}>
            <Stack className="properties-right-sidebar" spacing={2} sx={{ minWidth: 0 }}>
              <Card className="quick-links-card" elevation={0} sx={{ border: "1px solid #edf0f5", borderRadius: "4px" }}>
                <CardContent sx={{ p: "17px 16px 6px !important" }}>
                  <Typography component="h2" sx={{ fontSize: 18, fontWeight: 500, color: PINK, mb: 1.5 }}>Quick links</Typography>
                  {[
                    { label: "Home Interiors", href: "/?service=interiors", icon: <Home /> },
                    { label: "45 days guarantee", href: "/?service=guarantee", icon: <VerifiedUser /> },
                    { label: "Post Your Property", href: "/?postProperty=true", icon: <Edit /> },
                    { label: "Help & Support", href: "/?help=true", icon: <HelpOutlineOutlined /> },
                  ].map((item, index, items) => <ReactQuickLink key={item.label} {...item} last={index === items.length - 1} />)}
                </CardContent>
              </Card>
              <Card className="promotion-card promotion-home" elevation={0} sx={{ border: "1px solid #edf0f5", borderRadius: "4px", overflow: "hidden" }}>
                <CardContent><Typography component="h3" sx={{ fontSize: 16, fontWeight: 700, mb: 1 }}>Get Your Dream Home with No Brokerage</Typography><Typography fontSize={12} sx={{ mb: 1.5 }}>Save money. Save time. Live better.</Typography><Typography aria-hidden="true" sx={{ textAlign: "right", fontSize: 45 }}>🏡</Typography></CardContent>
              </Card>
              <Card className="promotion-card promotion-interiors" elevation={0} sx={{ border: "1px solid #edf0f5", borderRadius: "4px", background: "linear-gradient(120deg, #d8f4ff, #b5e5f5)" }}>
                <CardContent><Typography component="h3" sx={{ fontSize: 16, fontWeight: 700, mb: 1 }}>Home Interiors</Typography><Typography fontSize={12} sx={{ mb: 1.5, lineHeight: 1.6 }}>Design your dream home with expert designers.</Typography><Button component="a" href="/?service=interiors" variant="contained" sx={{ backgroundColor: "#17688d", textTransform: "none", fontSize: 11, "&:hover": { backgroundColor: "#125573" } }}>Know More</Button></CardContent>
              </Card>
              <Card className="promotion-card promotion-guarantee" elevation={0} sx={{ border: "1px solid #edf0f5", borderRadius: "4px", background: "linear-gradient(120deg, #dcfbf0, #c6f5e6)" }}>
                <CardContent><Typography component="h3" sx={{ fontSize: 16, fontWeight: 700, mb: 1 }}>45 Days Guarantee</Typography><Typography fontSize={12} sx={{ mb: 1.5, lineHeight: 1.6 }}>Find your home in just 45 days or get your money back.</Typography><Button component="a" href="/?service=guarantee" variant="contained" sx={{ backgroundColor: "#078260", textTransform: "none", fontSize: 11, "&:hover": { backgroundColor: "#05664b" } }}>Know More</Button></CardContent>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {showScheduleModal && scheduleProperty && (
        <Box className="visit-modal-backdrop" onClick={() => setShowScheduleModal(false)}>
          <Paper className="visit-schedule-modal" elevation={12} onClick={(event) => event.stopPropagation()}>
            <Box className="visit-modal-heading">
              <Box className="visit-modal-title-wrap">
                <Home className="visit-modal-home-icon" />
                <Typography component="h2">Schedule your FREE visit</Typography>
              </Box>
              <IconButton aria-label="Close schedule" onClick={() => setShowScheduleModal(false)}><Close /></IconButton>
            </Box>
            <Typography className="visit-modal-instruction">Please select your preferred date &amp; time to visit this property</Typography>

            <Box className="visit-date-heading-row">
              <Typography className="visit-section-label">Select Date</Typography>
              <Box className="visit-date-arrows">
                <IconButton size="small" aria-label="Previous dates" onClick={() => setScheduleDateOffset((value) => Math.max(0, value - 5))} disabled={scheduleDateOffset === 0}><ChevronRight sx={{ transform: "rotate(180deg)" }} /></IconButton>
                <IconButton size="small" aria-label="Next dates" onClick={() => setScheduleDateOffset((value) => value + 5)}><ChevronRight /></IconButton>
              </Box>
            </Box>
            <Box className="visit-date-grid">
              {scheduleDates.map((date) => {
                const dateKey = date.toDateString();
                const active = selectedScheduleDate === dateKey;
                return (
                  <Button key={dateKey} className={`visit-date-card ${active ? "selected" : ""}`} onClick={() => { setSelectedScheduleDate(dateKey); setSelectedScheduleSlot(""); }}>
                    <Typography className="visit-date-weekday">{date.toLocaleDateString("en-IN", { weekday: "short" })}</Typography>
                    <Typography className="visit-date-number">{date.toLocaleDateString("en-IN", { day: "2-digit" })}</Typography>
                    <Typography className="visit-date-month">{date.toLocaleDateString("en-IN", { month: "short" })}</Typography>
                  </Button>
                );
              })}
            </Box>

            <Typography className="visit-section-label visit-time-label">Select Time</Typography>
            <Box className="visit-period-tabs">
              {Object.keys(scheduleSlots).map((period) => (
                <Button key={period} className={schedulePeriod === period ? "active" : ""} onClick={() => { setSchedulePeriod(period); setSelectedScheduleSlot(""); }}>{period}</Button>
              ))}
            </Box>
            <Box className="visit-time-grid">
              {scheduleSlots[schedulePeriod].map((slot) => (
                <Button key={slot} className={`visit-time-slot ${selectedScheduleSlot === slot ? "selected" : ""}`} onClick={() => setSelectedScheduleSlot(slot)}>{slot}</Button>
              ))}
            </Box>
            <Button fullWidth variant="contained" className="visit-confirm-button" disabled={!selectedScheduleSlot} onClick={confirmScheduleVisit}>Confirm Booking</Button>
          </Paper>
        </Box>
      )}


    </Box>
  );
}

function RentSidebarFilters({ subtype, values, update, toggle, selectedBHK, setSelectedBHK, toggleBHK, expandedSections, sectionTitle, premium }) {
  const checkList = (key, options) => (
    <Stack spacing={0.25}>
      {options.map((option) => <FormControlLabel key={option} control={<Checkbox size="small" checked={(values[key] || []).includes(option)} onChange={() => toggle(key, option)} sx={{ color: "#c6c9cd", "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>{option}</Typography>} sx={{ ml: 0, my: -0.35 }} />)}
    </Stack>
  );
  const radioList = (key, options) => (
    <RadioGroup value={values[key] || ""} onChange={(event) => update(key, event.target.value)}>
      {options.map((option) => <FormControlLabel key={option} value={option} control={<Radio size="small" sx={{ color: "#c6c9cd", "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>{option}</Typography>} sx={{ ml: 0, my: -0.35 }} />)}
    </RadioGroup>
  );
  const section = (title, key, content) => <Box className="filter-section">{sectionTitle(title, key)}{expandedSections[key] !== false && content}</Box>;
  const rentRange = (max) => <Box sx={{ px: 1, pt: 1 }}><Slider value={values.rentRange || [0, max]} onChange={(_, value) => update("rentRange", value)} valueLabelDisplay="auto" min={0} max={max} sx={{ color: RENT_GREEN, "& .MuiSlider-thumb": { width: 15, height: 15 } }} /><Stack direction="row" justifyContent="space-between"><Typography fontSize={12} color="text.secondary">₹{Number(values.rentRange?.[0] ?? 0).toLocaleString("en-IN")}</Typography><Typography fontSize={12} color="text.secondary">₹{Number(values.rentRange?.[1] ?? max).toLocaleString("en-IN")}</Typography></Stack></Box>;

  if (subtype === "PG / Hostel") return <>
    {section("PG For", "pgFor", radioList("pgFor", ["Male", "Female", "Anyone"]))}
    {section("Room Type", "roomTypes", checkList("roomTypes", ["Single Room", "Double Room", "Triple Room", "Four Room"]))}
    <Box className="filter-section"><Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, mb: 1 }}>Rent Range</Typography>{rentRange(100000)}</Box>
    {section("Remove Seen Properties", "removeSeen", <FormControlLabel control={<Checkbox size="small" checked={values.removeSeen} onChange={(e) => update("removeSeen", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Stack direction="row" spacing={1} alignItems="center"><Typography fontSize={13}>Remove Seen Properties</Typography><Chip label="NEW" size="small" sx={{ height: 19, bgcolor: "#e9f8ef", color: "#15945b", fontSize: 10, fontWeight: 700 }} /></Stack>} sx={{ ml: 0 }} />)}
    {section("Preferred For", "preferredFor", checkList("preferredFor", ["Student", "Professional"]))}
    {section("Food Included", "foodIncluded", checkList("foodIncluded", ["Breakfast", "Lunch", "Dinner"]))}
    {section("Show Only", "pgShowOnly", <><FormControlLabel control={<Checkbox size="small" checked={(values.showOnly || []).includes("With Photos")} onChange={() => toggle("showOnly", "With Photos")} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>With Photos</Typography>} sx={{ ml: 0 }} /><FormControlLabel control={<Checkbox size="small" checked={values.attachedBathroom} onChange={(e) => update("attachedBathroom", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>Attached Bathroom</Typography>} sx={{ ml: 0 }} /></>)}
  </>;

  if (subtype === "Flatmates") return <>
    {section("Room Type", "flatmateRoomType", checkList("flatmateRoomType", ["Shared Room", "Single Room"]))}
    {section("Tenant Type", "tenantGender", radioList("tenantGender", ["Male", "Female"]))}
    <Box className="filter-section"><Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, mb: 1 }}>Rent Range</Typography>{rentRange(100000)}</Box>
    {section("Furnishing", "flatFurnishing", checkList("furnishing", ["Full", "Semi", "None"]))}
    {section("Property Type", "flatPropertyType", checkList("propertyTypes", ["Gated Societies", "Apartment", "Independent House/Villa", "Gated Community Villa"]))}
    {section("Show Only", "flatShowOnly", checkList("showOnly", ["Non Veg Allowed", "With Photos", "Gym"]))}
    {section("Remove Seen Properties", "flatRemoveSeen", <FormControlLabel control={<Checkbox size="small" checked={values.removeSeen} onChange={(e) => update("removeSeen", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Stack direction="row" spacing={1} alignItems="center"><Typography fontSize={13}>Remove Seen Properties</Typography><Chip label="NEW" size="small" sx={{ height: 19, bgcolor: "#e9f8ef", color: "#15945b", fontSize: 10, fontWeight: 700 }} /></Stack>} sx={{ ml: 0 }} />)}
    {section("Floors", "flatFloors", checkList("floors", ["Ground", "1 to 3", "4 to 6", "7 to 9", "10 & above", "Custom"]))}
    {section("Parking", "flatParking", checkList("parking", ["2 Wheeler", "4 Wheeler"]))}
    {section("Bathroom", "flatBathroom", radioList("bathrooms", ["1 or more", "2 or more", "3 or more"]))}
  </>;

  if (!premium) return <>
    {section("BHK Type", "bhk", <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 1 }}>{["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map((bhk) => { const checked = selectedBHK.includes(bhk); return <Button key={bhk} onClick={() => toggleBHK(bhk)} variant="outlined" sx={{ minWidth: 0, minHeight: 43, px: .5, borderRadius: 1.5, borderColor: checked ? "#159b91" : "#e4e5e7", bgcolor: checked ? "#e0f4f2" : "#fff", color: checked ? "#158d85" : "#555", textTransform: "none", fontSize: 12 }}>{bhk}</Button>; })}</Box>)}
    <Box className="filter-section"><Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, mb: 1 }}>Rent Range</Typography>{rentRange(500000)}</Box>
    {section("Visit properties within next 2 days", "visitWithinTwoDays", <FormControlLabel control={<Checkbox size="small" checked={values.visitWithinTwoDays} onChange={(e) => update("visitWithinTwoDays", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={12}>Show properties where owner is hosting a visit</Typography>} sx={{ ml: 0, alignItems: "flex-start" }} />)}
    {section("Availability", "availability", radioList("availability", ["Immediate", "Within 15 Days", "Within 30 Days", "After 30 Days"]))}
    {section("Preferred Tenants", "preferredTenants", checkList("preferredTenants", ["Family", "Company", "Bachelor Male", "Bachelor Female"]))}
    {section("Property Type", "propertyTypes", checkList("propertyTypes", ["Apartment", "Independent House/Villa", "Gated Community Villa", "Gated Societies"]))}
    {section("Furnishing", "furnishing", checkList("furnishing", ["Full", "Semi", "None"]))}
    {section("Parking", "parking", checkList("parking", ["2 Wheeler", "4 Wheeler"]))}
    {section("Show Only Lease Properties", "leaseOnly", <FormControlLabel control={<Checkbox size="small" checked={values.leaseOnly} onChange={(e) => update("leaseOnly", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>Show Only Lease Properties</Typography>} sx={{ ml: 0 }} />)}
  </>;
  return <>
    <Box className="filter-section"><Typography component="h3" sx={{ fontSize: 16, fontWeight: 600, mb: 1 }}>Built Up Area (sq. ft.)</Typography><Slider value={values.builtUpArea} onChange={(_, value) => update("builtUpArea", value)} valueLabelDisplay="auto" min={0} max={10000} sx={{ color: RENT_GREEN }} /><Stack direction="row" spacing={1}><TextField size="small" type="number" value={values.builtUpArea[0]} onChange={(e) => update("builtUpArea", [Number(e.target.value), values.builtUpArea[1]])} /><TextField size="small" type="number" value={values.builtUpArea[1]} onChange={(e) => update("builtUpArea", [values.builtUpArea[0], Number(e.target.value)])} /></Stack></Box>
    {section("Property Age", "propertyAge", radioList("propertyAge", ["< 1 year", "< 3 years", "< 5 years", "< 10 years"]))}
    {section("Bathroom", "bathrooms", radioList("bathrooms", ["1 or more", "2 or more", "3 or more"]))}
    {section("Floors", "floors", checkList("floors", ["Ground", "1 to 3", "4 to 6", "7 to 9", "10 & above", "Custom"]))}
    {section("Show Only", "showOnly", checkList("showOnly", ["Non Veg Allowed", "With Photos", "Gym"]))}
    {section("Remove Seen Properties", "removeSeen", <FormControlLabel control={<Checkbox size="small" checked={values.removeSeen} onChange={(e) => update("removeSeen", e.target.checked)} sx={{ "&.Mui-checked": { color: PINK } }} />} label={<Typography fontSize={13}>Remove Seen Properties</Typography>} sx={{ ml: 0 }} />)}
  </>;
}

function CommercialSidebarFilters({ values, update, toggle, premium }) {
  const propertyTypes = [
    "Office Space",
    "Co-Working",
    "Shop",
    "Showroom",
    "Godown/Warehouse",
    "Industrial Shed",
    "Industrial Building",
    "Other Business",
    "Restaurant/Cafe",
  ];

  const buildingTypes = [
    "Independent House",
    "Business Park",
    "Mall",
    "Standalone Building",
    "Independent Shop",
  ];

  const checkList = (key, options) => (
    <Box className="commercial-checkbox-grid">
      {options.map((option) => (
        <FormControlLabel
          key={option}
          control={
            <Checkbox
              size="small"
              checked={(values[key] || []).includes(option)}
              onChange={() => toggle(key, option)}
              sx={{
                color: "#c6c9cd",
                "&.Mui-checked": { color: RENT_GREEN },
                p: 0.5,
              }}
            />
          }
          label={<Typography fontSize={13}>{option}</Typography>}
          sx={{ m: 0, minWidth: 0 }}
        />
      ))}
    </Box>
  );

  const section = (title, content) => (
    <Box className="filter-section commercial-filter-section">
      <Typography
        component="h3"
        sx={{ fontSize: 15, fontWeight: 600, mb: 1, color: "#333" }}
      >
        {title}
      </Typography>
      {content}
    </Box>
  );

  if (!premium) {
    return (
      <>
        {section("Property Type", checkList("propertyTypes", propertyTypes))}

        {section(
          "Rent Range",
          <>
            <Slider
              value={values.rentRange}
              onChange={(_, value) => update("rentRange", value)}
              valueLabelDisplay="auto"
              min={0}
              max={500000}
              step={5000}
              sx={{ color: RENT_GREEN }}
            />
            <Stack direction="row" justifyContent="space-between">
              <Typography fontSize={12} color="text.secondary">
                ₹{Number(values.rentRange[0]).toLocaleString("en-IN")}
              </Typography>
              <Typography fontSize={12} color="text.secondary">
                ₹{Number(values.rentRange[1]).toLocaleString("en-IN")}
              </Typography>
            </Stack>
          </>
        )}

        {section(
          "Built-up Area (sq. ft.)",
          <>
            <Slider
              value={values.builtUpArea}
              onChange={(_, value) => update("builtUpArea", value)}
              valueLabelDisplay="auto"
              min={0}
              max={50000}
              step={500}
              sx={{ color: RENT_GREEN }}
            />
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                type="number"
                value={values.builtUpArea[0]}
                onChange={(event) =>
                  update("builtUpArea", [
                    Number(event.target.value),
                    values.builtUpArea[1],
                  ])
                }
                placeholder="Min"
              />
              <TextField
                size="small"
                type="number"
                value={values.builtUpArea[1]}
                onChange={(event) =>
                  update("builtUpArea", [
                    values.builtUpArea[0],
                    Number(event.target.value),
                  ])
                }
                placeholder="Max"
              />
            </Stack>
          </>
        )}

        {section(
          "Furnishing",
          checkList("furnishing", ["Full", "Semi", "None"])
        )}

        {section("Building Type", checkList("buildingTypes", buildingTypes))}

        {section(
          "Availability",
          checkList("availability", [
            "Immediate",
            "Within 15 Days",
            "Within 30 Days",
            "After 30 Days",
          ])
        )}

        {section(
          "Parking",
          checkList("parking", ["Public", "Reserved"])
        )}
      </>
    );
  }

  return (
    <>
      {section(
        "Show Only",
        <>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={values.showOnlyPhotos}
                onChange={(event) =>
                  update("showOnlyPhotos", event.target.checked)
                }
                sx={{ "&.Mui-checked": { color: RENT_GREEN } }}
              />
            }
            label={<Typography fontSize={13}>With Photos</Typography>}
            sx={{ ml: 0 }}
          />
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={values.removeSeen}
                onChange={(event) =>
                  update("removeSeen", event.target.checked)
                }
                sx={{ "&.Mui-checked": { color: RENT_GREEN } }}
              />
            }
            label={
              <Typography fontSize={13}>Remove Seen Properties</Typography>
            }
            sx={{ ml: 0 }}
          />
        </>
      )}

      {section(
        "Amenities",
        checkList("amenities", ["Power Backup", "Lift"])
      )}

      {section(
        "Floors",
        checkList("floors", [
          "Ground",
          "1 to 3",
          "4 to 6",
          "7 to 9",
          "10 and above",
        ])
      )}

      {section(
        "Property Age",
        <RadioGroup
          value={values.propertyAge}
          onChange={(event) => update("propertyAge", event.target.value)}
        >
          {[
            "Less than a Year",
            "1 to 5 year",
            "5 to 10 year",
            "More than 10 year",
          ].map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={
                <Radio
                  size="small"
                  sx={{ "&.Mui-checked": { color: RENT_GREEN } }}
                />
              }
              label={<Typography fontSize={13}>{option}</Typography>}
              sx={{ ml: 0 }}
            />
          ))}
        </RadioGroup>
      )}

      {section(
        "Custom Floor",
        <TextField
          size="small"
          fullWidth
          value={values.customFloor}
          onChange={(event) => update("customFloor", event.target.value)}
          placeholder="Enter floor"
        />
      )}
    </>
  );
}

function ReactQuickLink({ label, href, icon, last }) {
  return (
    <Box component="a" href={href} sx={{
      minHeight: 53, display: "grid", gridTemplateColumns: "23px minmax(0, 1fr) 17px",
      alignItems: "center", gap: 1, color: "#35475d", textDecoration: "none",
      borderBottom: last ? 0 : "1px solid #edf0f5", fontSize: 13,
      "&:hover": { color: PINK }, "& > .MuiSvgIcon-root:first-of-type": { color: "#536981" },
    }}>
      {icon}<Typography component="span" fontSize={13}>{label}</Typography><ChevronRight sx={{ fontSize: 18, color: "#93a0b1" }} />
    </Box>
  );
}