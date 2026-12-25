import { useEffect, useState } from "react";

import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Phone,
  ShieldCheck,
  Home,
} from "lucide-react";
import "./PropertiesDetails.css";

const API_URL = "http://localhost:5000/api/properties";

function formatPrice(price) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price on request";

  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.?0+$/, "")} Crore`;
  }

  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.?0+$/, "")} Lakh`;
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

function PropertyDetails() {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProperty() {
      const params = new URLSearchParams(window.location.search);
      const propertyId = params.get("id");

      if (!propertyId) {
        setError("No property was selected. Please return to the listings.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        // First use the already-loaded search results, if available.
        let selectedProperty = null;

        try {
          const cachedResults = JSON.parse(
            sessionStorage.getItem("nobrokerSearchResults") || "[]"
          );

          const cachedList = Array.isArray(cachedResults)
            ? cachedResults
            : cachedResults.properties || [];

          selectedProperty = cachedList.find(
            (item) => String(item._id || item.id) === propertyId
          );
        } catch {
          // Continue by requesting the backend.
        }

        // Fall back to the existing properties API.
        if (!selectedProperty) {
          const response = await axios.get(API_URL);
          const data = response.data;

          const list = Array.isArray(data)
            ? data
            : data?.properties || data?.results || [];

          selectedProperty = list.find(
            (item) => String(item._id || item.id) === propertyId
          );
        }

        if (!selectedProperty) {
          throw new Error("This property could not be found.");
        }

        if (!cancelled) {
          setProperty(selectedProperty);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load property details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProperty();

    return () => {
      cancelled = true;
    };
  }, []);

  function goBack() {
    window.location.href = "/?page=properties";
  }

  if (loading) {
    return (
      <main className="property-details-page">
        <div className="details-message">
          <div className="details-spinner" />
          <p>Loading property details...</p>
        </div>
      </main>
    );
  }

  if (error || !property) {
    return (
      <main className="property-details-page">
        <div className="details-message">
          <h2>Property details unavailable</h2>
          <p>{error || "We couldn't find this property."}</p>
          <button className="details-primary-button" onClick={goBack}>
            Back to properties
          </button>
        </div>
      </main>
    );
  }

  const title =
    property.title ||
    property.apartmentType ||
    property.propertyName ||
    "Residential Property";

  const location = [
    property.locality,
    property.city,
  ]
    .filter(Boolean)
    .join(", ");

  const images = Array.isArray(property.images)
    ? property.images.filter(Boolean)
    : [];

  const mainImage =
    property.image ||
    property.imageUrl ||
    images[0] ||
    "";

  const price = formatPrice(property.price ?? property.amount);

  const area = property.area
    ? `${Number(property.area).toLocaleString("en-IN")} sq.ft.`
    : "Not specified";

  const bhk =
    property.bhkType ||
    property.bhk ||
    property.bedrooms ||
    "";

  const bathrooms = property.bathrooms || property.bathroomCount || "";

  const description =
    property.description ||
    "Contact the property owner for more information about this property.";

  const ownerPhone = property.ownerPhone || property.contactNumber || "";

  return (
    <main className="property-details-page">
      <header className="details-header">
        <button
          className="details-brand"
          onClick={() => (window.location.href = "/")}
          aria-label="Go to homepage"
        >
          <span className="details-brand-mark">N</span>
          <span>
            No<span>Broker</span>
          </span>
        </button>

        <button className="details-back-button" onClick={goBack}>
          <ArrowLeft size={18} />
          Back to properties
        </button>
      </header>

      <div className="details-container">
        <div className="details-breadcrumb">
          <button onClick={() => (window.location.href = "/")}>
            Home
          </button>
          <span>/</span>
          <button onClick={goBack}>Properties</button>
          <span>/</span>
          <span>Property Details</span>
        </div>

        <section className="details-main-card">
          <div className="details-image-section">
            {mainImage ? (
              <img
                className="details-main-image"
                src={mainImage}
                alt={title}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="details-image-placeholder">
                <Home size={58} />
                <span>Property image unavailable</span>
              </div>
            )}

            <span className="details-image-badge">
              {property.adType || "Property"}
            </span>

            {images.length > 1 && (
              <div className="details-image-count">
                {images.length} photos
              </div>
            )}
          </div>

          <div className="details-information">
            <div className="details-title-row">
              <div>
                <p className="details-eyebrow">
                  PROPERTY DETAILS
                </p>

                <h1>{title}</h1>

                <p className="details-location">
                  <MapPin size={18} />
                  {location || "Location not specified"}
                </p>
              </div>

              <div className="details-price-block">
                <span>Expected Price</span>
                <strong>{price}</strong>
              </div>
            </div>

            <div className="details-divider" />

            <div className="details-highlights">
              {bhk && (
                <div className="details-highlight">
                  <BedDouble size={23} />
                  <div>
                    <strong>{bhk}</strong>
                    <span>Bedrooms</span>
                  </div>
                </div>
              )}

              {bathrooms && (
                <div className="details-highlight">
                  <Bath size={23} />
                  <div>
                    <strong>{bathrooms}</strong>
                    <span>Bathrooms</span>
                  </div>
                </div>
              )}

              <div className="details-highlight">
                <Maximize size={23} />
                <div>
                  <strong>{area}</strong>
                  <span>Area</span>
                </div>
              </div>
            </div>

            <div className="details-divider" />

            <h2>About this property</h2>
            <p className="details-description">{description}</p>

            <div className="details-facts">
              {property.propertyType && (
                <div>
                  <span>Property Type</span>
                  <strong>{property.propertyType}</strong>
                </div>
              )}

              {property.apartmentType && (
                <div>
                  <span>Apartment Type</span>
                  <strong>{property.apartmentType}</strong>
                </div>
              )}

              {property.propertyStatus && (
                <div>
                  <span>Status</span>
                  <strong>{property.propertyStatus}</strong>
                </div>
              )}

              {property.furnishing && (
                <div>
                  <span>Furnishing</span>
                  <strong>{property.furnishing}</strong>
                </div>
              )}

              {property.floor !== undefined &&
                property.floor !== null &&
                property.floor !== "" && (
                  <div>
                    <span>Floor</span>
                    <strong>{property.floor}</strong>
                  </div>
                )}

              {property.facing && (
                <div>
                  <span>Facing</span>
                  <strong>{property.facing}</strong>
                </div>
              )}
            </div>

            <div className="details-trust-note">
              <ShieldCheck size={21} />
              <span>
                Review property information and confirm details with
                the owner before making a decision.
              </span>
            </div>

            <div className="details-actions">
              <button
                className="details-primary-button"
                onClick={() => {
                  if (ownerPhone) {
                    setShowPhone(true);
                  } else {
                    window.alert(
                      "The owner's phone number is not available for this listing."
                    );
                  }
                }}
              >
                <Phone size={18} />
                {showPhone && ownerPhone
                  ? ownerPhone
                  : "Contact Owner"}
              </button>

              <button
                className="details-secondary-button"
                onClick={goBack}
              >
                Back to Listings
              </button>
            </div>
          </div>
        </section>

        <p className="details-disclaimer">
          Property details are provided for information purposes.
          Please verify the information before proceeding.
        </p>
      </div>
    </main>
  );
}

export default PropertyDetails;