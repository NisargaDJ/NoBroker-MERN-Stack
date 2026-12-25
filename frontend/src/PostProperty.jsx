import React, { useState, useEffect } from "react";

import axios from "axios";

import { Camera, ExternalLink, Award, ChevronDown } from "lucide-react";

import "./PostProperty.css";

const API_URL = "http://localhost:5000/api/properties";

const CITIES = [

  "Bangalore", "Mumbai", "Chennai", "Hyderabad", "Pune",

  "Delhi", "Kolkata", "Ahmedabad", "Noida", "Gurgaon",

];

const PROPERTY_OPTIONS = {

  Residential: ["Rent", "Resale", "PG/Hostel", "Flatmates"],

  Commercial: ["Rent", "Resale"],

  "Land/Plot": ["Sale"],

};

const TESTIMONIALS = [

  {

    text: "After posting my property ads on No broker they provided me with an easy way to rent out my apartment, it was otherwise very difficult for me to do. NoBroker found the right people whom I can trust for my rental property.",

    name: "Anil",

    city: "Mumbai",

  },

  {

    text: "The service that I got from NoBroker was very helpful. Comparing this site to other sites Nobroker gets much more tenants by using the right property advertisements. I got very friendly and productive service from the team. I am thankful to them because I got a good tenant in just 8 days for my place.",

    name: "Anil Kant",

    city: "Chennai",

  },

];

const DASHBOARD_CATEGORIES = [

  "Rent",

  "Sale",

  "Commercial Rent",

  "Commercial Sale",

  "PG/Hostel",

  "Flatmates",

  "Land/Plot",

];

function createDraft(category) {

  const commercial = category.startsWith("Commercial");

  return {

    draftId: `${Date.now()}-${Math.random()}`,

    title: "",

    description: "",

    propertyType:

      category === "Land/Plot"

        ? "Land/Plot"

        : commercial

          ? "Commercial"

          : "Residential",

    adType: commercial

      ? "Commercial"

      : ["Sale", "Land/Plot"].includes(category)

        ? "Buy"

        : "Rent",

    commercialAdType: commercial

      ? category.replace("Commercial ", "")

      : "",

    rentType:

      category === "PG/Hostel"

        ? "PG / Hostel"

        : category === "Flatmates"

          ? "Flatmates"

          : "Full House",

    tenantType: "",

    roomType: "",

    city: "",

    locality: "",

    bhkType: "",

    area: "",

    price: "",

    furnishing: "",

    bathrooms: "",

    listingStatus: "Active",

    image: "",

    images: [],

  };

}

function PostProperty({ onOpenLogin, loggedInUser, initialDashboard = false, onPremium }) {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  const [city, setCity] = useState("");
  const [cityOpen, setCityOpen] = useState(false);

  const [whatsapp, setWhatsapp] = useState(true);

  const [propertyType, setPropertyType] = useState("Residential");

  const [adType, setAdType] = useState("Rent");

  const [error, setError] = useState("");

  const [showPropertyCards, setShowPropertyCards] = useState(initialDashboard);

  const [showAll, setShowAll] = useState(false);
  const [myProperties, setMyProperties] = useState([]);

  const draftKey = `nobrokerDashboardDrafts:${loggedInUser?._id || loggedInUser?.id || loggedInUser?.phone || "guest"}`;
  const [draftProperties, setDraftProperties] = useState([]);
  useEffect(() => {
    try { setDraftProperties(JSON.parse(sessionStorage.getItem(draftKey) || "[]")); }
    catch { setDraftProperties([]); }
  }, [draftKey]);

  const [propertiesLoading, setPropertiesLoading] = useState(false);

  const [propertiesError, setPropertiesError] = useState("");

  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const [selectedDashboardTab, setSelectedDashboardTab] =

    useState("All");

  const [onlyActive, setOnlyActive] = useState(false);

  useEffect(() => {

    const slider = setInterval(() => {

      setTestimonialIndex(

        (previous) => (previous + 1) % TESTIMONIALS.length

      );

    }, 2000);

    return () => clearInterval(slider);

  }, []);

  // Load logged-in user's properties.

  useEffect(() => {

    if (!loggedInUser) return;

    let cancelled = false;

    const loadMyProperties = async () => {

      try {

        setPropertiesLoading(true);

        setPropertiesError("");

        const token = localStorage.getItem("nobrokerToken");

        if (!token) {

          setPropertiesError("Please log in to view your properties.");

          return;

        }

        const response = await axios.get(`${API_URL}/mine`, {

          headers: {

            Authorization: `Bearer ${token}`,

          },

        });

        if (cancelled) return;

        setMyProperties(response.data.properties || []);

      } catch (error) {

        console.error("Load my properties error:", error);

        if (!cancelled) {

          setPropertiesError(

            error.response?.data?.message ||

              "Unable to load your properties. Please try again."

          );

        }

      } finally {

        if (!cancelled) {

          setPropertiesLoading(false);

        }

      }

    };

    loadMyProperties();

    return () => {

      cancelled = true;

    };

  }, [showPropertyCards, loggedInUser]);

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  const dashboardTabs = [

    "All",

    ...DASHBOARD_CATEGORIES,

  ];

  // Category matching for dashboard tabs.

  const matchesCategory = (property, category) => {

    const ad = property.adType;

    const rent = property.rentType || "";

    const type = property.propertyType || "";

    switch (category) {

      case "All":

        return true;

      case "Rent":

        return (

          ad === "Rent" &&

          (rent === "" || rent === "Full House")

        );

      case "Sale":

        return (

          ad === "Buy" &&

          !type.toLowerCase().includes("land")

        );

      case "Commercial Rent":

        return (

          ad === "Commercial" &&

          property.commercialAdType === "Rent"

        );

      case "Commercial Sale":

        return (

          ad === "Commercial" &&

          property.commercialAdType === "Sale"

        );

      case "PG/Hostel":

        return (

          ad === "Rent" &&

          ["PG / Hostel", "PG/Hostel"].includes(rent)

        );

      case "Flatmates":

        return ad === "Rent" && rent === "Flatmates";

      case "Land/Plot":

        return (

          type.toLowerCase().includes("land") ||

          type.toLowerCase().includes("plot")

        );

      default:

        return true;

    }

  };

  // Category buttons append drafts instead of filtering the dashboard.
  const handleDashboardCategoryClick = (category) => {
    setOnlyActive(false);
    setSelectedDashboardTab("All");
    if (category === "All") return;
    const draft = { ...createDraft(category), city: city || "Bangalore", price: 0 };
    setDraftProperties(previous => {
      const next = [...previous, draft];
      sessionStorage.setItem(draftKey, JSON.stringify(next));
      return next;
    });
  };

  // Navigate to the separate posting page.

  const handlePostNow = (property) => {

    const category =

      (property.adType === "Commercial" || property.propertyType === "Commercial")

        ? `Commercial ${property.commercialAdType || "Rent"}`

        : property.propertyType === "Land/Plot"

          ? "Land/Plot"

          : property.rentType === "PG / Hostel"

            ? "PG/Hostel"

            : property.rentType === "Flatmates"

              ? "Flatmates"

              : property.adType === "Buy"

                ? "Sale"

                : "Rent";

    sessionStorage.setItem("nobrokerPostCategory", category);

    sessionStorage.setItem(

      "nobrokerPostProperty",

      JSON.stringify({

        propertyId: property._id || "",
         openGallery: property.openGallery || false,
         postingDetails: property.postingDetails || {},
         images: property.images || [],
         videos: property.postingDetails?.formData?.videos || [],

        draftId: property.draftId || "",
        draftKey,

        category,

        propertyType: property.propertyType || "",

        adType: property.adType || "",

        commercialAdType: property.commercialAdType || "",

        rentType: property.rentType || "",

        title: property.title || "",

        city: property.city || "",

        locality: property.locality || "",

        bhkType: property.bhkType || "",

        price: property.price || "",

        area: property.area || "",

        furnishing: property.furnishing || "",

        bathrooms: property.bathrooms || "",

        description: property.description || "",

      })

    );

    // Go to the separate property-details page.

    window.history.pushState(

      {},

      "",

      "/?page=post-property-details"

    );

    window.dispatchEvent(new PopStateEvent("popstate"));

    window.scrollTo({ top: 0, behavior: "auto" });

  };

  const filteredProperties = myProperties.filter((property) => {

    if (

      onlyActive &&

      (property.draftId || property.available === false || (property.listingStatus || "Active") !== "Active")

    ) {

      return false;

    }

    return true;

  });

  const filteredDraftProperties = draftProperties.filter((property) => {

    if (

      onlyActive &&

      (property.draftId || property.available === false || (property.listingStatus || "Active") !== "Active")

    ) {

      return false;

    }

    return true;

  });

  const displayedProperties = [

    ...filteredProperties,

    ...filteredDraftProperties,

  ];

  const handlePropertyType = (type) => {

    setPropertyType(type);

    setAdType(PROPERTY_OPTIONS[type][0]);

  };

  const handleSubmit = () => {

    if (loggedInUser && localStorage.getItem("nobrokerToken")) {
      if (!city) { setError("Please select your city"); return; }
      const category = propertyType === "Commercial" ? `Commercial ${adType === "Resale" ? "Sale" : "Rent"}` : propertyType === "Land/Plot" ? "Land/Plot" : adType === "Resale" ? "Sale" : adType;
      handlePostNow({ ...createDraft(category), city });
      return;
    }
    if (!name.trim()) {

      setError("Please enter your name");

      return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      setError("Please enter a valid email address");

      return;

    }

    if (!/^[6-9]\d{9}$/.test(phone)) {

      setError("Please enter a valid 10 digit mobile number");

      return;

    }

    if (!city) {

      setError("Please select your city");

      return;

    }

    setError("");

    onOpenLogin?.(phone, () => setShowPropertyCards(true), { name, email });

  };

  const getPropertyTypeLabel = (property) => {

    if ((property.adType === "Commercial" || property.propertyType === "Commercial")) {

      return `Commercial ${property.commercialAdType || ""}`.trim();

    }

    if (property.propertyType === "Land/Plot") {

      return "Land/Plot";

    }

    return property.rentType || property.adType || "Residential";

  };

  const getPropertyLocation = (property) => {

    return [

      property.locality,

      property.city,

    ]

      .filter(Boolean)

      .join(", ");

  };

  const getPropertyPrice = (property) => {

    if (

      property.price === "" ||

      property.price === null ||

      property.price === undefined

    ) {

      return "Price not added";

    }

    return `₹${Number(property.price).toLocaleString("en-IN")}`;

  };

  return (

    <div className={`post-property-page ${loggedInUser ? "pp-authenticated" : ""}`}>
      {loggedInUser && <div className="pp-page-title"><h1>Sell or Rent your Property For Free</h1><a href="/">Looking for a property? <u>Click Here</u></a></div>}

      <div

        className={`pp-main-layout ${

          showPropertyCards ? "pp-dashboard-layout" : ""

        }`}

      >

        {/* LEFT BENEFITS PANEL */}

        <aside className="pp-benefits-panel">

          <h2>Why Post through us?</h2>

          <div className="pp-benefit-item">

            <img

              src="/images/post-property/Zero_Brokerage.svg"

              alt=""

              className="pp-benefit-icon"

            />

            <span>Zero Brokerage</span>

          </div>

          <div className="pp-benefit-item">

            <img

              src="/images/post-property/Faster Tenants.svg"

              alt=""

              className="pp-benefit-icon"

            />

            <span>Faster Tenants</span>

          </div>

          <div className="pp-benefit-item">

            <img

              src="/images/post-property/10 lac tenants.svg"

              alt=""

              className="pp-benefit-icon"

            />

            <span>10 lac tenants/buyers connections</span>

          </div>

          <div className="pp-testimonial">

            <h2>30 Lac+ Home Owners Trust Us</h2>

            <div className="pp-review-slide" key={testimonialIndex}><p>

              {currentTestimonial.text}

            </p>

            <div className="pp-review-author">

              <strong>{currentTestimonial.name}</strong>

              <span> | {currentTestimonial.city}</span>

            </div>

            </div><div className="pp-review-dots">· · · · ·</div>

          </div>

        </aside>

        {/* RIGHT PANEL */}

        <main className="pp-form-panel">

          {showPropertyCards ? (

            <div className="pp-dashboard">

              {/* Dashboard heading */}

              <div className="pp-dashboard-heading">

                <h2>

                  You have already posted {myProperties.length + draftProperties.length} properties on NoBroker

                </h2>

                

                <label className="pp-active-switch">Only Active <input type="checkbox" checked={onlyActive} onChange={e => setOnlyActive(e.target.checked)} /><span /></label>
              </div>

              {/* Category tabs */}

              <div className="pp-dashboard-tabs">

                {dashboardTabs.map((tab) => (

                  <button

                    key={tab.replace("Commercial ", "Commercial-")}

                    type="button"

                    className={

                      selectedDashboardTab === tab ? "active" : ""

                    }

                    onClick={() =>

                      handleDashboardCategoryClick(tab)

                    }

                  >

                    {tab.replace("Commercial ", "Commercial-")}

                  </button>

                ))}

              </div>

              {/* Loading/error/empty states */}

              {propertiesLoading ? (

                <p className="pp-dashboard-message">

                  Loading your properties...

                </p>

              ) : propertiesError ? (

                <p className="pp-dashboard-error">

                  {propertiesError}

                </p>

              ) : displayedProperties.length === 0 ? (

                <div className="pp-dashboard-message">

                  <h3>No properties found</h3>

                  <p>

                    Click Post Now below to create a property.

                  </p>

                </div>

              ) : (

                <div className="pp-property-card-grid">

                  {(showAll ? displayedProperties : [...filteredProperties.slice(0, 2), ...filteredDraftProperties]).map((property) => {

                    const isDraft = Boolean(property.draftId);

                    const propertyImage =

                      property.image || property.images?.[0] || "";

                    const location =

                      getPropertyLocation(property);

                    return (

                      <article

                        className="pp-dashboard-property-card"

                        key={property._id || property.draftId}

                      >

                        <span className="pp-replica-status">{isDraft || property.available === false ? "In Progress" : property.listingStatus || "Active"}</span>
                        <span className="pp-replica-ribbon">{property.adType === "Buy" || property.commercialAdType === "Sale" ? "For Sale" : "For Rent"}</span>
                        <div className="pp-replica-body">
                          <div className="pp-replica-info">
                            <h3>{property.title || `${property.bhkType || (property.propertyType === "Residential" ? "1 BHK" : property.propertyType)} for ${property.adType === "Buy" || property.commercialAdType === "Sale" ? "Sale" : property.rentType === "PG / Hostel" ? "PG/Hostel" : property.rentType === "Flatmates" ? "Flatmates" : "Rent"}`} {property._id && <a aria-label="View property" href={`/?page=property-details&id=${encodeURIComponent(property._id)}`}><ExternalLink size={16}/></a>}</h3>
                            <p>{property.adType === "Buy" || property.commercialAdType === "Sale" ? "Price" : "Rent"}: <strong>{getPropertyPrice(property)}</strong> · <strong>{property.city || "City not added"}</strong></p>
                            <button type="button" className="pp-replica-edit" onClick={() => handlePostNow(property)}>Edit</button>
                          </div>
                          <div className="pp-replica-media">
                            {propertyImage ? <img src={propertyImage} alt="Property"/> : <Camera size={38} strokeWidth={1.2}/>}
                            <button type="button" onClick={() => handlePostNow({...property, openGallery:true})}>Upload Media</button>
                          </div>
                        </div>
                        <div className="pp-replica-footer"><span>{property.contactCount > 0 ? `${property.contactCount} Contacted` : "None Contacted"}</span><button type="button" onClick={onPremium}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 2l3 2 3.5.5 1 3.5 2 3-2 3-1 3.5-3.5.5-3 2-3-2-3.5-.5-1-3.5-2-3 2-3 1-3.5L9 4z"/><path d="m9 17-2 5 5-2 5 2-2-5"/><path d="m12 7 1.2 2.4 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/></svg> Go Premium</button></div>
                      </article>

                    );

                  })}

                </div>

              )}

              {filteredProperties.length > 2 && <button type="button" className="pp-replica-show" onClick={() => setShowAll(v => !v)}>{showAll ? "Show less" : `Show all ${displayedProperties.length} properties`} <ChevronDown size={20} style={{transform:showAll ? "rotate(180deg)" : "none"}}/></button>}
              {/* Premium promotion below the property cards */}
              <div
                className="pp-premium-banner"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  flexWrap: "wrap",
                  margin: "24px 0 32px",
                  padding: "20px 24px",
                  border: "1px solid #d5e9df",
                  borderLeft: "6px solid #4b9876",
                  borderRadius: "9px",
                  background: "#edf6f1",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: "1 1 420px" }}>
                  <div style={{ width: "46px", height: "46px", borderRadius: "8px", background: "#4b9876", color: "white", display: "grid", placeItems: "center", fontSize: "30px", flexShrink: 0 }}>+</div>
                  <div>
                    <h3 style={{ margin: "0 0 5px", fontSize: "19px", fontWeight: 600, color: "#263746" }}>
                      Upgrade to Premium — get tenants and buyers faster
                    </h3>
                    <p style={{ margin: 0, fontSize: "17px", color: "#687b91" }}>
                      90% listing visibility · 5x more visits · Relationship Manager Included
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onPremium}
                  style={{ background: "#009688", color: "#fff", border: 0, borderRadius: "7px", padding: "14px 26px", fontSize: "17px", fontWeight: 600, cursor: "pointer" }}
                >
                  Explore Premium Plans
                </button>
              </div>

              {/* OR separator */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "0 0 28px", color: "#d8d8d8" }}>
                <div style={{ height: "1px", background: "#ddd", flex: 1 }} />
                <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#dedede", color: "white", display: "grid", placeItems: "center", fontSize: "13px" }}>OR</span>
                <div style={{ height: "1px", background: "#ddd", flex: 1 }} />
              </div>

              {/* Single New Property / Post Now callout, matching the reference */}
              <section
                className="pp-new-property-callout"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", padding: "0 0 10px", minHeight: "210px" }}
              >
                <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: "24px", fontWeight: 500, color: "#34495a" }}>New Property?</h3>
                  <h3 style={{ margin: "0 0 18px", fontSize: "24px", fontWeight: 500, color: "#34495a" }}>Post your property for free</h3>
                  <p style={{ margin: "0 0 18px", fontSize: "22px", lineHeight: 1.55, color: "#263746", maxWidth: "440px" }}>
                    Find tenants and buyers without any brokerage with NoBroker.
                  </p>
                  <button
                    type="button"
                    className="pp-post-now-button"
                    onClick={() => { setShowPropertyCards(false); window.scrollTo(0, 0); }}
                    style={{ background: "#ff385c", color: "white", border: 0, borderRadius: "3px", padding: "16px 36px", fontSize: "20px", fontWeight: 600, cursor: "pointer" }}
                  >
                    Post Now
                  </button>
                </div>
                <img
                  src="/images/post-property/post-now-house.png"
                  alt="House with Rent and Sale signs"
                  style={{ width: "44%", minWidth: "200px", maxWidth: "440px", height: "auto", objectFit: "contain", flex: "0 1 44%", alignSelf: "flex-end", marginBottom: "14px" }}
                />
              </section>

            </div>

          ) : (

            <>

              {/* OWNER DETAILS */}

              {loggedInUser && <h2 className="pp-view-all">You have already posted {myProperties.length + draftProperties.length} properties on NoBroker <button type="button" onClick={() => setShowPropertyCards(true)}>view all</button></h2>}
              <div className="pp-owner-fields">
                {!loggedInUser && <>

                <input

                  type="text"

                  placeholder="Name"

                  value={name}

                  onChange={(e) => setName(e.target.value)}

                />

                <input

                  type="email"

                  placeholder="Enter your email like name@gmail.com"

                  value={email}

                  onChange={(e) => setEmail(e.target.value)}

                />

                <div className="pp-phone-field">

                  <span className="pp-country-code">

                    🇮🇳 &nbsp;+91⌄

                  </span>

                  <input

                    type="tel"

                    placeholder="Mobile Number"

                    maxLength={10}

                    value={phone}

                    onChange={(e) =>

                      setPhone(

                        e.target.value.replace(/\D/g, "").slice(0, 10)

                      )

                    }

                  />

                </div>

                </>}
                <div className="pp-city-picker" onBlur={e => {if (!e.currentTarget.contains(e.relatedTarget)) setCityOpen(false);}} onKeyDown={e => {if(e.key === "Escape") {setCityOpen(false); e.currentTarget.querySelector("button")?.focus();}}}>
                  <button type="button" className="pp-city-trigger" aria-expanded={cityOpen} onClick={() => setCityOpen(v => !v)}>{city || "Select City"}<ChevronDown size={16}/></button>
                  {cityOpen && <div className="pp-city-options" aria-label="Cities">{CITIES.map(item => <button type="button" key={item} className={city === item ? "selected" : ""} onClick={() => {setCity(item);setCityOpen(false);}}>{item}</button>)}</div>}
                </div>

              </div>

              {/* WHATSAPP */}

              <div className="pp-whatsapp-row">

                <span>Get updates on</span>

                <svg className="pp-whatsapp-logo" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#25D366" d="M12 1.5a10.4 10.4 0 0 0-9 15.6L1.5 22.5l5.6-1.4A10.5 10.5 0 1 0 12 1.5Z" />
                  <path fill="#fff" d="M8.1 6.3c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.1 1.1-1.1 2.7s1.2 3.2 1.4 3.4c.2.2 2.3 3.7 5.7 5 .8.3 1.5.5 2 .6.8.2 1.5.1 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.4-.3-.8-.5l-2.2-1c-.4-.2-.6-.3-.9.2l-1 1.2c-.2.3-.5.3-.9.1-1.1-.5-2-1-2.9-1.9-.7-.7-1.2-1.4-1.4-1.8-.2-.4 0-.6.2-.8l.6-.7.3-.6c.1-.2.1-.5 0-.7L8.1 6.3Z" />
                </svg>

                <span>WhatsApp</span>

                <button

                  type="button"

                  className={`pp-toggle ${whatsapp ? "active" : ""}`}

                  onClick={() => setWhatsapp(!whatsapp)}

                  aria-label="Toggle WhatsApp updates"

                  aria-pressed={whatsapp}

                >

                  <span />

                </button>

              </div>

              {/* PROPERTY TYPE */}

              <section className="pp-property-section">

                <h3>Property type</h3>

                <div className="pp-property-tabs">

                  {["Residential", "Commercial", "Land/Plot"].map(

                    (type) => (

                      <button

                        type="button"

                        key={type}

                        className={

                          propertyType === type ? "selected" : ""

                        }

                        onClick={() => handlePropertyType(type)}

                      >

                        {type}

                        {type === "Land/Plot" && (

                          <span className="pp-new-label">New</span>

                        )}

                      </button>

                    )

                  )}

                </div>

                <div className="pp-ad-type-box">

                  <h4>Select Property Ad Type</h4>

                  <div

                    className={`pp-ad-type-options ${

                      propertyType === "Commercial"

                        ? "pp-options-two"

                        : propertyType === "Land/Plot"

                          ? "pp-options-one"

                          : "pp-options-four"

                    }`}

                  >

                    {PROPERTY_OPTIONS[propertyType].map(

                      (option) => (

                        <button

                          type="button"

                          key={option}

                          className={

                            adType === option ? "selected" : ""

                          }

                          onClick={() => setAdType(option)}

                        >

                          {option}

                        </button>

                      )

                    )}

                  </div>

                </div>

                {error && <p className="pp-error">{error}</p>}

                <button

                  type="button"

                  className="pp-start-button"

                  onClick={handleSubmit}

                >

                  Start Posting Your Ad For FREE

                </button>

              </section>

            </>

          )}

        </main>

      </div>

      {/* MISSED CALL BAR */}

      <div className="pp-missed-call">

        <span><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAfCAYAAAAbW8YEAAACu0lEQVR4nLXWS2hVVxSA4e/em7RGfISosYpVLFqhIJGCj4FSBCkdaMGBA+lMLCqISCdCEToqiIKIA3FSJ4Ui6lCQUh04sUVpnYmI1YramNQ3PqPxdrDWIScSk0hOFmz2ufueff693rvm0B5vyUx8iEc5KpeWnKdgFjpybTqe4AaujBf0O6zDR7iGuejEJfyCI3hQFbSOBdiAGajl7wbuJngLVlcFJDSt4wO05TP051xDE7OrhNZHfgVh7o4qoc18fiM0K2tZz3lmVcAC2oO+hLXgRa6XRzteVwmFq6W1Rmm90HYWWquGXkxYUwRU2eTwZx6ACnxbx2NcNmC+iQl9hZd4LvL07lsHGRMU/sDfwq9PRSF4nfNug83/sCroP/hNBFQrpooyuB0nVViNylA4Jfw2IcE/C7PXhtg3JmkpPV9Ht/DxHFEQ/q0ayGBN72EXpgm/rsVX4w2FX7HPQMHYjsXjDYWjuI/b+BzbMH+8oddxUJh5ItYLM8+pCtryjvXjWCj6bAe24g5ujeKbn4hrTkO0zJooMr0jQYmUWYQvRJf5QVSpk8PsWYmd6ErILZER3aL4nBgO2oGbIpp/Ek28H/uxHAdEtDPQ9pZgb2o4FZPwsQjIPnEPW4pd72ri93NuYocIqrbUdLOoxV8Lv/dgBfbkAeaKWJiUoHZRcJ5jI7qGM6/8YA824XtxeevDmgSdxxnh87bc0ycCtGiRRVntT2U+HQlaSK/w1WV8m5snC991CTcV962iBzO4hBb/1UZ7R+rM+bAoGH8JC0xILYoLXG2IUc8DFb8b76NpIb/nWINv8KXwdUOYsHzNaS0diOjFb0YLHUpO5+gUJl8lIvhZQpoG8rQ9gU9xZyzQQnrxY8LnYZkom7PxmUib7nz3GM5WAS3De3GhtDZDpM9kkT7nGL4iVSH/CdPeKC/+D97hlkma8dNLAAAAAElFTkSuQmCC" alt="" aria-hidden="true" style={{width:24,height:24,objectFit:"contain",verticalAlign:"middle",flexShrink:0}} /></span>

        Give a missed call to <strong>869-000-5267</strong> to get help with your property listing

      </div>

      {/* THREE BENEFITS */}

      <section className="pp-benefits-row">

        <div className="pp-benefit-card">

          <img

            src="/images/post-property/no calls from brokers.png"

            alt="No Calls From Brokers"

          />

          <h3>No Calls From Brokers</h3>
          <p>Your information is kept confidential and you no longer have to worry about calls from brokers.</p>

        </div>

        <div className="pp-benefit-card">

          <img

            src="/images/post-property/verified tentants.png"

            alt="Verified Tenants"

          />

          <h3>Verified Tenants</h3>
          <p>Thanks to our technology, only verified and genuine tenants can call you.</p>

        </div>

        <div className="pp-benefit-card">

          <img

            src="/images/post-property/save brokerage.png"

            alt="Save Brokerage"

          />

          <h3>Save Brokerage</h3>
          <p>No Brokers means No Brokerage! Buy yourself a gift.</p>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="pp-how-it-works">

        <h2>How it Works</h2>

        <div className="pp-process-row">

          <div className="pp-process-text">

            <h3>Simple Listing Process</h3>

            <p>

              As an owner you can list your property in a few minutes. Just fill out our super simple form. Your property will go live after verification.

            </p>

          </div>

          <img

            src="/images/post-property/simple listing process.jpg"

            alt="Simple Listing Process"

          />

        </div>

        <div className="pp-process-row pp-process-reverse">

          <img

            src="/images/post-property/Tenant Selects Property and Schedules an Appointment.jpg"

            alt="Tenant Selects Property and Schedules an Appointment"

          />

          <div className="pp-process-text">

            <h3>Tenant Selects Property and Schedules an Appointment</h3>

            <p>

              Interested tenants can select your property and

              schedule an appointment to visit.

            </p>

          </div>

        </div>

        <div className="pp-process-row">

          <div className="pp-process-text">

            <h3>Deal Closure</h3>

            <p>

              Meet the tenant or buyer directly and close your

              property deal without brokerage.

            </p>

          </div>

          <img

            src="/images/post-property/deal closure.jpg"

            alt="Deal Closure"

          />

        </div>

      </section>

      {/* SEO CONTENT */}

      <section className="pp-seo-content">

        <h2>Rent or Sell Property Online Easily With NoBroker</h2>

        <p>

          Looking to rent or sell your property online? With NoBroker,

          you can list your property without paying hefty commissions.

          Whether you want to rent a house, post a property for sale,

          or find tenants, our platform makes the process simple and easy.

        </p>

        <p>

          NoBroker helps property owners connect directly with genuine

          tenants and buyers, making the process of renting or selling

          a property easier.

        </p>

        <h3>NoBroker's House Sell & Rent Advertisement Services</h3>

        <table className="pp-services-table">

          <thead>

            <tr>

              <th>FEATURE</th>

              <th>DESCRIPTION</th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>Zero Brokerage</td>

              <td>Buy, sell or rent your property without paying brokerage to agents.</td>

            </tr>

            <tr>

              <td>Free Listing</td>

              <td>Post your property advertisement for free on NoBroker.</td>

            </tr>

            <tr>

              <td>Easy and Quick Process</td>

              <td>List your property through a simple and convenient process.</td>

            </tr>

            <tr>

              <td>Increased Property Visibility</td>

              <td>Reach potential tenants and buyers through the NoBroker platform.</td>

            </tr>

            <tr>

              <td>Dedicated Support</td>

              <td>Get assistance with your property advertisement.</td>

            </tr>

            <tr>

              <td>Tenant/Buyer Background Verification</td>

              <td>Connect with genuine tenants and buyers.</td>

            </tr>

          </tbody>

        </table>

      </section>

      {/* PROPERTY LISTING PROCESS */}

      <section className="pp-seo-content">

        <h2>How to Sell Property Online with NoBroker Property Listing</h2>

        <p>

          NoBroker makes it easy to sell or rent your property online.

          Follow these simple steps to connect with potential tenants

          and buyers.

        </p>

        <h3>1. Easy Property Listing Process</h3>

        <p>

          As a property owner, you can list your property in just a few

          minutes. Simply fill out our easy-to-use form with property

          details, location, amenities, and price information.

        </p>

        <h3>2. Tenant/Buyer Schedules an Appointment</h3>

        <p>

          Once your rent or sale listing is live, interested tenants

          or buyers can request your contact details to arrange a visit.

          Both parties receive contact information, enabling them to

          connect directly.

        </p>

        <p>

          Here's how NoBroker ensures that tenants and buyers find your listing:

        </p>

        <ol>

          <li>

            <strong>Potential Tenant/Buyer Views the Listing:</strong>

            Potential tenants or buyers browse property advertisements,

            filtering by location, price, and property type.

          </li>

          <li>

            <strong>They Initiate Direct Contact:</strong>

            Once they find a suitable listing, they can obtain contact

            information.

          </li>

          <li>

            <strong>You Receive Alerts:</strong>

            You are notified when someone shows interest in your property.

          </li>

        </ol>

        <h3>3. Property Visit and Deal Closure</h3>

        <p>

          After connecting, the property owner and tenant or buyer can

          arrange a site visit. NoBroker helps facilitate a smooth deal

          closure with additional services like rental agreement creation

          and doorstep delivery, painting and cleaning services.

        </p>

        <p>

          By avoiding middlemen, you get to sell your property or rent

          out your property quickly and efficiently, without brokerage fees.

        </p>

        <h2>Types of Property Listings Available on NoBroker</h2>

        <p>Here's an overview of the property listings available on NoBroker:</p>

        <h3>1. Residential Properties</h3>

        <p>

          List residential properties for rent or sale, including

          apartments, independent houses, villas and other homes.

        </p>

        <h3>2. Commercial Properties</h3>

        <p>

          List commercial properties for rent or sale, including

          office spaces, shops and other commercial spaces.

        </p>

        <h3>3. Plots</h3>

        <p>

          List plots and land for sale and connect with interested buyers.

        </p>

      </section>

      {/* FAQ */}

      <section className="pp-faq-section">

        <h2>Frequently asked questions</h2>

        <p>

          If you are looking to rent or sell your individual house,

          flat, or commercial property the first thing you need to

          decide is how to find a buyer or tenant.

        </p>

        <p>

          Here are a few frequently asked questions and answers about

          house rent, house selling, commercial property rent and

          commercial property selling.

        </p>

        <div className="pp-faq-list">

          <details>

            <summary>

              Is it free to Post home for rent on NoBroker's List Your Property page?

            </summary>

            <p>

              Yes, you can post your property for rent on NoBroker

              without paying brokerage.

            </p>

          </details>

          <details>

            <summary>

              Why should I use NoBroker to advertise my home rental?

            </summary>

            <p>

              NoBroker helps property owners connect directly with

              potential tenants without involving brokers.

            </p>

          </details>

          <details>

            <summary>

              Can I advertise both residential and commercial properties on NoBroker's List Your Property page?

            </summary>

            <p>

              Yes, you can list residential and commercial properties

              for rent or sale.

            </p>

          </details>

          <details>

            <summary>

              How does NoBroker ensure the security of my property listings and interactions with potential tenants or buyers?

            </summary>

            <p>

              NoBroker provides verification and support to help

              property owners connect with genuine interested users.

            </p>

          </details>

          <details>

            <summary>

              Can I receive extra support from NoBroker for Renting or selling my flat online?

            </summary>

            <p>

              Yes, NoBroker offers additional property-related services

              and support options.

            </p>

          </details>

        </div>

      </section>

    </div>

  );

}

export default PostProperty;
