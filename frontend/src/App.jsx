import AIChat from "./AIChat";
import PaymentPage from "./PaymentPage";
import SubscriptionPage from "./SubscriptionPage";

import { useEffect, useState, useRef } from "react";

import axios from "axios";

import { createPortal } from "react-dom";

import {
  MapPin,
  ChevronDown,
  Search,
  Menu,
  X,
  Check,
  UserRound,
} from "lucide-react";

import Properties from "./Properties";

import PropertyDetails from "./PropertiesDetails";

import RentFilters from "./RentFilters";

import Footer from "./Footer";

import PostProperty from "./PostProperty";

import PropertyDetailsStep from "./PropertyDetailsStep";

import "./index.css";

const API_URL = "http://localhost:5000/api/search-filters/search";

const AUTH_URL = "http://localhost:5000/api/auth";

const PAYMENT_API_URL = "http://localhost:5000/api/payments";

const CITIES = [
  "Bangalore",
  "Mumbai",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Delhi",
  "Kolkata",
  "Ahmedabad",
  "Noida",
  "Gurgaon",
];

const LOCALITIES = {
  Bangalore: [
    "Whitefield",
    "Marathahalli",
    "Sarjapur Road",
    "Electronic City",
    "HSR Layout",
    "Koramangala",
    "BTM Layout",
    "Indiranagar",
    "Hebbal",
    "Yelahanka",
    "Bannerghatta Road",
    "Jayanagar",
    "JP Nagar",
    "Banashankari",
    "Bellandur",
  ],

  Mumbai: [
    "Andheri",
    "Powai",
    "Thane",
    "Borivali",
    "Navi Mumbai",
    "Kandivali",
    "Malad",
    "Goregaon",
  ],

  Chennai: [
    "Velachery",
    "Anna Nagar",
    "Porur",
    "Tambaram",
    "OMR",
    "Adyar",
  ],

  Hyderabad: [
    "Gachibowli",
    "Madhapur",
    "Kondapur",
    "Kukatpally",
    "Miyapur",
    "Manikonda",
  ],

  Pune: [
    "Hinjewadi",
    "Wakad",
    "Baner",
    "Kharadi",
    "Hadapsar",
    "Viman Nagar",
  ],

  Delhi: [
    "Dwarka",
    "Rohini",
    "Saket",
    "Janakpuri",
    "Vasant Kunj",
  ],

  Kolkata: [
    "Salt Lake",
    "New Town",
    "Behala",
    "Dum Dum",
  ],

  Ahmedabad: [
    "Satellite",
    "Bopal",
    "Chandkheda",
    "Maninagar",
  ],

  Noida: [
    "Sector 62",
    "Sector 137",
    "Sector 150",
    "Sector 75",
  ],

  Gurgaon: [
    "Sohna Road",
    "Golf Course Road",
    "Sector 56",
    "Dwarka Expressway",
  ],
};

const COMMERCIAL_PROPERTY_OPTIONS = [
  "Office Space",
  "Co-Working",
  "Shop",
  "Showroom",
  "Industrial Building",
  "Industrial Shed",
  "Godown/Warehouse",
  "Other Business",
  "Restaurant/Cafe",
];

const COMMERCIAL_AVAILABILITY_OPTIONS = [
  "Immediate",
  "Within 15 Days",
  "Within 30 Days",
  "After 30 Days",
];

const BHK_OPTIONS = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "4+ BHK",
];

function getCurrentPage() {
  const params = new URLSearchParams(window.location.search);

  return params.get("page") || "home";
}

function App() {
  const [page, setPage] = useState(getCurrentPage);

  useEffect(() => {
    const syncPage = () => {
      setPage(getCurrentPage());
    };

    window.addEventListener("popstate", syncPage);

    const timer = setInterval(syncPage, 200);

    return () => {
      window.removeEventListener("popstate", syncPage);
      clearInterval(timer);
    };
  }, []);

  return (
    <>
      <MainApp />
      {page !== "payment" && <AIChat />}
    </>
  );
}


function MainApp() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const [activeTab, setActiveTab] = useState("Buy");

  const [city, setCity] = useState("Bangalore");

  const [showCities, setShowCities] = useState(false);

  const [showLocalities, setShowLocalities] = useState(false);

  const [showBhk, setShowBhk] = useState(false);
  const [showPropertyStatus, setShowPropertyStatus] = useState(false);

  const [showMenu, setShowMenu] = useState(false);

  const [showLogin, setShowLogin] = useState(false);

  const [loginInitialPhone, setLoginInitialPhone] = useState("");
  const [loginProfile, setLoginProfile] = useState({});

  const [loginSuccessCallback, setLoginSuccessCallback] =
    useState(null);

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const saved = localStorage.getItem("nobrokerUser");

      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [localityInput, setLocalityInput] = useState("");

  const [localities, setLocalities] = useState([]);

  // Buy and Commercial filters

  const [propertyType, setPropertyType] = useState("Full House");

  const [bhkTypes, setBhkTypes] = useState([]);

  const [propertyStatus, setPropertyStatus] = useState("");

  const [newBuilderProjects, setNewBuilderProjects] = useState(false);

  // Commercial filters

  const [commercialTransactionType, setCommercialTransactionType] =
    useState("Rent");

  const [commercialPropertyTypes, setCommercialPropertyTypes] =
    useState([]);

  const [commercialAvailability, setCommercialAvailability] =
    useState("");

  const [showCommercialPropertyType, setShowCommercialPropertyType] =
    useState(false);

  // Rent filters

  const [rentPropertyType, setRentPropertyType] =
    useState("Full House");

  const [rentBhkTypes, setRentBhkTypes] = useState([]);

  const [rentRoomType, setRentRoomType] = useState("");

  const [rentTenantType, setRentTenantType] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [paymentLoading, setPaymentLoading] = useState(false);

  // Prevent duplicate checkout attempts and stale payment locks.

  const paymentInProgressRef = useRef(false);

  const paymentResponseHandledRef = useRef(false);

  useEffect(() => {
    function handleBrowserNavigation() {
      setCurrentPage(getCurrentPage());
    }

    window.addEventListener("popstate", handleBrowserNavigation);

    return () => {
      window.removeEventListener(
        "popstate",
        handleBrowserNavigation
      );
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("nobrokerToken");

    if (!token) {
      setLoggedInUser(null);

      localStorage.removeItem("nobrokerUser");
    }
  }, []);

  function navigateTo(page, propertyId = null) {
    let url = "/";

    if (page !== "home") {
      url = `/?page=${encodeURIComponent(page)}`;
    }

    if (page === "property-details" && propertyId) {
      url += `&id=${encodeURIComponent(propertyId)}`;
    }

    window.history.pushState({}, "", url);

    setCurrentPage(page);

    setShowMenu(false);

    setShowProfileMenu(false);

    setShowLogin(false);

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openLogin(initialPhone = "", onSuccess = null, profile = {}) {
    setLoginInitialPhone(typeof initialPhone === "string" ? initialPhone : "");
    setLoginProfile(profile);

    setLoginSuccessCallback(() => onSuccess);

    setShowLogin(true);

    setShowMenu(false);
  }

  function handlePostProperty() {
  const token = localStorage.getItem("nobrokerToken");

  const isLoggedIn = Boolean(loggedInUser && token);



  if (!isLoggedIn) {
    navigateTo("post-property");
    return;
  }

  if (currentPage === "subscription") {
    navigateTo("my-properties");
  } else {
    navigateTo("subscription");
  }
}

  function handleLogout() {
    localStorage.removeItem("nobrokerToken");

    localStorage.removeItem("nobrokerUser");

    setLoggedInUser(null);

    setShowProfileMenu(false);

    navigateTo("home");
    setMessage("You have signed out successfully.");
  }

  async function handleSubscribe(plan, user = loggedInUser, preference = {}) {
    const planNameById = {
      freedom: "Freedom",
      relax: "Relax",
      moneyback: "MoneyBack",
      "super-relax": "Super Relax",
    };

    const planName = planNameById[plan?.id];

    if (!planName) {
      alert("Unable to identify the selected subscription plan.");
      return;
    }

    const userName = user?.name || user?.fullName || "";

    const email = user?.email || "";

    const phone =
      user?.phone || user?.mobile || user?.mobileNumber || "";

    if (!userName || !email || !phone) {
      openLogin(phone, (updatedUser) =>
        handleSubscribe(plan, updatedUser, preference)
      );

      return;
    }

    // Prevent duplicate checkout attempts.

    if (paymentInProgressRef.current) {
      alert("A payment is already being processed.");
      return;
    }

    paymentInProgressRef.current = true;

    paymentResponseHandledRef.current = false;

    setPaymentLoading(true);

    function resetPaymentState() {
      paymentInProgressRef.current = false;

      setPaymentLoading(false);
    }

    try {
      // Load Razorpay Checkout if it has not loaded already.

      if (!window.Razorpay) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");

          script.src =
            "https://checkout.razorpay.com/v1/checkout.js";

          script.onload = resolve;

          script.onerror = () =>
            reject(
              new Error("Could not load Razorpay checkout.")
            );

          document.body.appendChild(script);
        });
      }

      const orderResponse = await axios.post(
        `${PAYMENT_API_URL}/create-order`,
        {
          planName,
          userName,
          email,
          phone,
        }
      );

      const { order, keyId } = orderResponse.data;

      if (!order?.id || !keyId) {
        throw new Error(
          "Backend did not return a valid Razorpay order."
        );
      }

      if (!keyId.startsWith("rzp_test_")) {
        throw new Error("This college demo requires Razorpay Test Mode.");
      }

      const checkout = new window.Razorpay({
        key: keyId,

        amount: order.amount,

        currency: order.currency,

        name: "NoBroker",

        description: `${plan.name} Subscription`,

        order_id: order.id,

        prefill: {
          name: userName,
          email,
          // Do not prefill the personal phone number in Test Mode.
          ...(!keyId.startsWith("rzp_test_") ? { contact: phone } : {}),
        },

        notes: {
          subscriptionPlan: planName,
          billingState: preference.state || "",
        },

        ...(preference.method ? { config: { display: { blocks: { preferred: { name: "Selected payment method", instruments: [{ method: preference.method, ...(preference.method === "netbanking" && preference.bank ? { banks: [preference.bank] } : {}) }] } }, sequence: ["block.preferred"], preferences: { show_default_blocks: false } } } } : {}),
        theme: {
          color: plan.color || "#00a58b",
        },

        // Reset payment state when checkout is closed.

        modal: {
          ondismiss: () => {
            if (!paymentResponseHandledRef.current) {
              resetPaymentState();
            }
          },
        },

        handler: async (paymentResponse) => {
          paymentResponseHandledRef.current = true;

          try {
            const verifyResponse = await axios.post(
              `${PAYMENT_API_URL}/verify-payment`,
              paymentResponse
            );

            if (verifyResponse.data?.success) {
              alert(
                `Payment successful! Your ${plan.name} subscription payment has been verified. Transaction ID: ${paymentResponse.razorpay_payment_id}`
              );
            } else {
              alert(
                "Payment was received, but verification could not be completed. Please contact support with your payment ID."
              );
            }
          } catch (verificationError) {
            console.error(
              "Razorpay verification error:",
              verificationError
            );

            alert(
              `Payment verification failed. Please contact support and provide Payment ID: ${paymentResponse.razorpay_payment_id}`
            );
          } finally {
            resetPaymentState();
          }
        },
      });

      checkout.on("payment.failed", async (failure) => {
        paymentResponseHandledRef.current = true;

        try {
          await axios.post(
            `${PAYMENT_API_URL}/payment-failed`,
            {
              razorpay_order_id: order.id,

              reason:
                failure?.error?.description ||
                failure?.error?.reason ||
                "Payment failed",
            }
          );
        } catch (recordError) {
          console.error(
            "Could not record payment failure:",
            recordError
          );
        }

        resetPaymentState();

        alert(
          failure?.error?.description ||
            "Payment failed. Please try again."
        );
      });

      // Open Razorpay checkout.

      checkout.open();
    } catch (error) {
      console.error("Subscription checkout error:", error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to start payment. Please try again."
      );

      resetPaymentState();
    }
  }

  function changeTab(tab) {
    setActiveTab(tab);

    setMessage("");

    setCommercialTransactionType("Rent");

    setCommercialPropertyTypes([]);

    setCommercialAvailability("");

    setShowCommercialPropertyType(false);

    // Reset Buy and Commercial filters.

    setPropertyType("Full House");

    setBhkTypes([]);

    setPropertyStatus("");

    setNewBuilderProjects(false);

    setShowBhk(false);
    setShowPropertyStatus(false);

    // Reset Rent filters.

    setRentPropertyType("Full House");

    setRentBhkTypes([]);

    setRentRoomType("");

    setRentTenantType("");
  }

  function changeCity(newCity) {
    setCity(newCity);

    setLocalities([]);

    setLocalityInput("");

    setShowCities(false);

    setShowLocalities(false);
  }

  function addLocality(locality) {
    if (localities.includes(locality)) {
      setLocalityInput("");

      setShowLocalities(false);

      return;
    }

    if (localities.length >= 3) {
      setMessage("You can select up to three localities.");

      setShowLocalities(false);

      return;
    }

    setLocalities((previous) => [...previous, locality]);

    setLocalityInput("");

    setShowLocalities(false);

    setMessage("");
  }

  function toggleBhk(bhk) {
    setBhkTypes((previous) =>
      previous.includes(bhk)
        ? previous.filter((item) => item !== bhk)
        : [...previous, bhk]
    );
  }

  function toggleCommercialPropertyType(type) {
    setCommercialPropertyTypes((previous) =>
      previous.includes(type)
        ? previous.filter((item) => item !== type)
        : [...previous, type]
    );
  }

  const localityOptions = LOCALITIES[city] || [];

  const filteredLocalities = localityOptions.filter((locality) =>
    locality.toLowerCase().includes(localityInput.trim().toLowerCase())
  );

  async function handleSearch(event) {
    event.preventDefault();

    setMessage("");

    setShowCities(false);

    setShowLocalities(false);

    setShowBhk(false);
    setShowPropertyStatus(false);

    const searchData = {
      tab: activeTab.toLowerCase(),

      type: activeTab,

      city,

      localities,

      location: localities.join(", "),

      commercialTransactionType:
        activeTab === "Commercial"
          ? commercialTransactionType
          : "",

      commercialPropertyTypes:
        activeTab === "Commercial"
          ? commercialPropertyTypes
          : [],

      commercialAvailability:
        activeTab === "Commercial" &&
        commercialTransactionType === "Buy"
          ? commercialAvailability
          : "",

      // Preserve the existing Buy and Commercial filter fields.

      propertyType:
        activeTab === "Rent" ? rentPropertyType : propertyType,

      bhkTypes:
        activeTab === "Rent"
          ? rentPropertyType === "Full House"
            ? rentBhkTypes
            : []
          : propertyType === "Full House"
            ? bhkTypes
            : [],

      propertyStatus:
        activeTab !== "Rent" && propertyType === "Full House"
          ? propertyStatus
          : "",

      newBuilderProjects:
        activeTab !== "Rent" &&
        propertyType === "Full House"
          ? newBuilderProjects
          : false,

      // Rent-specific filters.

      // Tenant type is used consistently for PG and Flatmates.

      tenantType:
        activeTab === "Rent" ? rentTenantType : "",

      roomType:
        activeTab === "Rent" ? rentRoomType : "",
    };

    setLoading(true);

    try {
      const token = localStorage.getItem("nobrokerToken");

      const response = await axios.post(API_URL, searchData, {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {},
      });

      sessionStorage.setItem(
        "nobrokerLastSearch",
        JSON.stringify(searchData)
      );

      sessionStorage.setItem(
        "nobrokerSearchResults",
        JSON.stringify(response.data)
      );

      navigateTo("properties");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Search failed";

      setMessage(
        `Unable to complete the search: ${errorMessage}. Please check that your backend is running.`
      );
    } finally {
      setLoading(false);
    }
  }

  function renderLoginModal() {
    if (!showLogin) return null;
    return createPortal(
          <div
            className="nb-login-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowLogin(false);
              }
            }}
          >
            <section
              className="nb-login-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="nb-login-title"
            >
              <button
                className="nb-login-close"
                type="button"
                onClick={() => setShowLogin(false)}
                aria-label="Close login"
              >
                <X size={27} strokeWidth={2} />
              </button>

              <div className="nb-login-left">
                <img
                  className="nb-login-house"
                  src="/images/signupHome.png"
                  alt="House illustration"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <h2 id="nb-login-title">Login/Sign up</h2>

                <ul className="nb-login-benefits">
                  <li>
                    <Check size={17} />

                    <span>Zero Brokerage.</span>
                  </li>

                  <li>
                    <Check size={17} />

                    <span>Thousands of new listings daily.</span>
                  </li>

                  <li>
                    <Check size={17} />

                    <span>100 Cr+ Brokerage saved monthly.</span>
                  </li>
                </ul>
              </div>

              <LoginPhoneForm
                initialPhone={loginInitialPhone}
                initialProfile={loginProfile}
                onLoginSuccess={(user) => {
                  if (user) {
                    setLoggedInUser(user);

                    localStorage.setItem(
                      "nobrokerUser",
                      JSON.stringify(user)
                    );
                  }

                  setShowLogin(false);

                  setShowProfileMenu(false);

                  if (loginSuccessCallback) {
                    loginSuccessCallback(user);

                    setLoginSuccessCallback(null);
                  }
                }}
              />
            </section>
          </div>,
      document.body
    );
  }

  const authenticated = Boolean(loggedInUser && localStorage.getItem("nobrokerToken"));
  useEffect(() => {
    if (!authenticated && ["subscription", "payment", "post-property-details", "my-properties"].includes(currentPage)) {
      navigateTo("post-property");
    }
  }, [authenticated, currentPage]);

  if (!authenticated && ["subscription", "payment", "post-property-details", "my-properties"].includes(currentPage)) return null;

  if (currentPage === "payment") {
    return <>
      <PaymentPage user={loggedInUser} paymentApi={PAYMENT_API_URL} plan={selectedPlan} loading={paymentLoading} onBack={() => navigateTo("subscription")} onPay={(preference) => handleSubscribe(selectedPlan, loggedInUser, preference)} />
      {renderLoginModal()}
    </>;
  }

  if (currentPage === "property-details") {
    return <PropertyDetails />;
  }

  if (currentPage === "properties") {
    return (
      <>
        <Properties
          loggedInUser={loggedInUser}
          onRequestLogin={openLogin}
          onLogout={handleLogout}
          onPostProperty={handlePostProperty}
          onMyProperties={() => navigateTo("my-properties")}
        />
        {renderLoginModal()}
      </>
    );
  }

  return (
    <div className={`page${currentPage === "home" ? " nb-home-sizing" : currentPage === "subscription" ? " nb-subscription-sizing" : ""}`} id="home">
      <header className="navbar">
        <a
          className="logo"
          href="/"
          aria-label="NoBroker home"
          onClick={(event) => {
            event.preventDefault();

            navigateTo("home");
          }}
        >
          <img
            src="/images/nb_logo_new_trans.svg"
            alt="NoBroker"
            className="nobroker-logo-image"
          />
        </a>

        <nav className="nav-actions">
          <button className="pay-tuition-fee" type="button">
            <img
              src="https://assets.nobroker.in/nb-new/public/payrent.png"
              alt=""
              className="pay-tuition-fee-icon"
            />

            <span className="pay-tuition-fee-divider" />

            <span className="pay-tuition-fee-text">
              Pay Tuition Fee
            </span>
          </button>

          <button
            className="post-button"
            type="button"
            onClick={handlePostProperty}
          >
            Post Your Property
          </button>

          {currentPage === "subscription" && <span className="subscription-coin"><small>New</small><b>N</b></span>}
          {loggedInUser ? (
            <div className="nb-user-wrapper">
              <button
                className="nb-user-button"
                type="button"
                onClick={() =>
                  setShowProfileMenu((previous) => !previous)
                }
                aria-expanded={showProfileMenu}
              >
                <span className="nb-user-avatar">
                  {currentPage === "subscription" ? <svg viewBox="0 0 32 32" width="32" height="32"><circle cx="16" cy="16" r="15" fill="#858c9d"/><circle cx="16" cy="11" r="5" fill="white"/><path d="M6 25Q16 12 26 25" fill="white"/></svg> : <UserRound size={18} />}
                </span>

                <span>
                  {loggedInUser.name ||
                    loggedInUser.fullName ||
                    "My Account"}
                </span>

                <ChevronDown size={16} />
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
                      onClick={() => {
                        setShowProfileMenu(false);

                        if (["My Dashboard", "My Listing"].includes(item)) navigateTo("my-properties");
                        else setMessage(`${item} selected.`);
                      }}
                    >
                      {item}
                    </button>
                  ))}

                  <button
                    className="nb-signout"
                    type="button"
                    onClick={handleLogout}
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
                onClick={openLogin}
              >
                Sign up
              </button>

              <button
                className="nav-link"
                type="button"
                onClick={openLogin}
              >
                Log in
              </button>
            </>
          )}

          {currentPage === "subscription" && <span className="subscription-bell" aria-label="Notifications"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4M12 2v2"/></svg></span>}
          <div className="menu-wrapper">
            <button
              className="menu-button"
              type="button"
              onClick={() =>
                setShowMenu((previous) => !previous)
              }
              aria-expanded={showMenu}
            >
              {showMenu ? <X size={23} /> : <Menu size={23} />}

              <span>Menu</span>
            </button>

            {showMenu && (
              <div className="menu-dropdown">
                <button type="button" onClick={openLogin}>
                  Login / Sign up
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo("home-interiors")}
                >
                  Home Interiors
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo("45-days-guarantee")}
                >
                  45 Days Guarantee
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main className="main-content">
        {currentPage === "subscription" ? (
          <SubscriptionPage onSubscribe={(plan) => { setSelectedPlan(plan); navigateTo("payment"); }} />
        ) : currentPage === "post-property-details" ? (
          <PropertyDetailsStep />
        ) : ["post-property", "my-properties"].includes(currentPage) ? (
          <PostProperty onPremium={() => navigateTo("subscription")} key={currentPage} loggedInUser={loggedInUser} initialDashboard={currentPage === "my-properties"} onOpenLogin={openLogin} />
        ) : (
          <>
            <h1 className="main-heading">
              World's Largest NoBrokerage Property Site
            </h1>

            <div className="service-links">
              <button
                type="button"
                className="service-link"
                onClick={() => navigateTo("home-interiors")}
              >
                <img
                  src="/images/HomeInteriorHome.svg"
                  alt=""
                  className="service-button-icon"
                />

                <span>Home Interiors</span>
              </button>

              <span className="service-divider" />

              <button
                type="button"
                className="service-link"
                onClick={() => navigateTo("45-days-guarantee")}
              >
                <img
                  src="/images/45%20days.svg"
                  alt=""
                  className="service-button-icon"
                />

                <span>45-Days Guarantee</span>
              </button>
            </div>

            <section
              className="search-section"
              aria-label="Property search"
            >
              <div className="tabs">
                {["Buy", "Rent", "Commercial"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`tab ${
                      activeTab === tab ? "active" : ""
                    }`}
                    onClick={() => changeTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <form className="search-form" onSubmit={handleSearch}>
                <div className="search-top-row">
                  <div className="city-wrapper">
                    <button
                      type="button"
                      className="city-select"
                      onClick={() => {
                        setShowCities((previous) => !previous);

                        setShowLocalities(false);
                      }}
                      aria-expanded={showCities}
                    >
                      <MapPin size={21} className="muted-icon" />

                      <span>{city}</span>

                      <ChevronDown
                        size={19}
                        className="muted-icon city-arrow"
                      />
                    </button>

                    {showCities && (
                      <div className="floating-dropdown city-dropdown">
                        {CITIES.map((item) => (
                          <button
                            type="button"
                            key={item}
                            onClick={() => changeCity(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="locality-wrapper">
                    <div className="locality-input-area">
                      {localities.map((locality) => (
                        <span
                          className="locality-chip"
                          key={locality}
                        >
                          {locality}

                          <button
                            type="button"
                            aria-label={`Remove ${locality}`}
                            onClick={() =>
                              setLocalities((previous) =>
                                previous.filter(
                                  (item) => item !== locality
                                )
                              )
                            }
                          >
                            <X size={13} />
                          </button>
                        </span>
                      ))}

                      <input
                        type="text"
                        value={localityInput}
                        placeholder={
                          localities.length
                            ? "Add another locality"
                            : "Search up to three localities, societies, or landmarks"
                        }
                        onChange={(event) => {
                          setLocalityInput(event.target.value);

                          setShowLocalities(true);
                        }}
                        onFocus={() => {
                          setShowLocalities(true);

                          setShowCities(false);
                        }}
                        onKeyDown={(event) => {
                          if (
                            event.key === "Enter" &&
                            filteredLocalities.length > 0
                          ) {
                            event.preventDefault();

                            addLocality(filteredLocalities[0]);
                          }
                        }}
                      />
                    </div>

                    {showLocalities && (
                      <div className="floating-dropdown locality-dropdown">
                        {localityInput.trim() === "" && (
                          <p className="dropdown-hint">
                            Popular localities in {city}
                          </p>
                        )}

                        {filteredLocalities.length > 0 ? (
                          filteredLocalities.map((locality) => (
                            <button
                              type="button"
                              key={locality}
                              disabled={
                                localities.includes(locality) ||
                                localities.length >= 3
                              }
                              onClick={() => addLocality(locality)}
                            >
                              <MapPin size={16} />

                              <span>{locality}</span>
                            </button>
                          ))
                        ) : (
                          <p className="dropdown-hint">
                            No matching localities found.
                          </p>
                        )}

                        <p className="dropdown-footer">
                          Select up to three localities
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    className="search-button"
                    type="submit"
                    disabled={loading}
                  >
                    <Search size={24} />

                    <span>
                      {loading ? "Searching..." : "Search"}
                    </span>
                  </button>
                </div>

                <div className="search-bottom-row">
                  {activeTab === "Rent" ? (
                    <RentFilters
                      propertyType={rentPropertyType}
                      setPropertyType={setRentPropertyType}
                      bhkTypes={rentBhkTypes}
                      setBhkTypes={setRentBhkTypes}
                      roomType={rentRoomType}
                      setRoomType={setRentRoomType}
                      tenantType={rentTenantType}
                      setTenantType={setRentTenantType}
                    />
                  ) : activeTab === "Commercial" ? (
                    <div className="commercial-filters">
                      <div className="property-type-options">
                        <label className="radio-option">
                          <input
                            type="radio"
                            name="commercialTransactionType"
                            value="Rent"
                            checked={
                              commercialTransactionType === "Rent"
                            }
                            onChange={() => {
                              setCommercialTransactionType("Rent");

                              setCommercialAvailability("");
                            }}
                          />

                          <span className="custom-radio" />

                          <span>Rent</span>
                        </label>

                        <label className="radio-option">
                          <input
                            type="radio"
                            name="commercialTransactionType"
                            value="Buy"
                            checked={
                              commercialTransactionType === "Buy"
                            }
                            onChange={() =>
                              setCommercialTransactionType("Buy")
                            }
                          />

                          <span className="custom-radio" />

                          <span>Buy</span>
                        </label>
                      </div>

                      <div className="filter-wrapper">
                        <button
                          type="button"
                          className="filter-select"
                          onClick={() =>
                            setShowCommercialPropertyType(
                              (previous) => !previous
                            )
                          }
                        >
                          {commercialPropertyTypes.length > 0
                            ? commercialPropertyTypes.join(", ")
                            : "Property Type"}

                          <ChevronDown size={16} />
                        </button>

                        {showCommercialPropertyType && (
                          <div className="floating-dropdown">
                            {COMMERCIAL_PROPERTY_OPTIONS.map(
                              (type) => (
                                <label
                                  className="checkbox-option"
                                  key={type}
                                >
                                  <input
                                    type="checkbox"
                                    checked={commercialPropertyTypes.includes(
                                      type
                                    )}
                                    onChange={() =>
                                      toggleCommercialPropertyType(
                                        type
                                      )
                                    }
                                  />

                                  <span>{type}</span>
                                </label>
                              )
                            )}
                          </div>
                        )}
                      </div>

                      {commercialTransactionType === "Buy" && (
                        <div className="filter-wrapper">
                          <select
                            className="filter-select"
                            value={commercialAvailability}
                            onChange={(event) =>
                              setCommercialAvailability(
                                event.target.value
                              )
                            }
                          >
                            <option value="">Availability</option>

                            {COMMERCIAL_AVAILABILITY_OPTIONS.map(
                              (option) => (
                                <option
                                  value={option}
                                  key={option}
                                >
                                  {option}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="property-type-options">
                        <label className="radio-option">
                          <input
                            type="radio"
                            name="propertyType"
                            value="Full House"
                            checked={propertyType === "Full House"}
                            onChange={() =>
                              setPropertyType("Full House")
                            }
                          />

                          <span className="custom-radio" />

                          <span>Full House</span>
                        </label>

                        <label className="radio-option">
                          <input
                            type="radio"
                            name="propertyType"
                            value="Land or Plot"
                            checked={propertyType === "Land or Plot"}
                            onChange={() => {
                              setPropertyType("Land or Plot");

                              setShowBhk(false);
    setShowPropertyStatus(false);
                            }}
                          />

                          <span className="custom-radio" />

                          <span>Land/Plot</span>
                        </label>
                      </div>

                      {propertyType === "Full House" ? (
                        <>
                          <div className="filter-wrapper bhk-wrapper">
                            <button
                              type="button"
                              className={`filter-select ${
                                showBhk ? "filter-open" : ""
                              }`}
                              onClick={() =>
                                (setShowPropertyStatus(false), setShowBhk((previous) => !previous))
                              }
                              aria-expanded={showBhk}
                            >
                              <span>
                                {bhkTypes.length
                                  ? bhkTypes.join(", ")
                                  : "BHK Type"}
                              </span>

                              <ChevronDown size={19} />
                            </button>

                            {showBhk && (
                              <div className="floating-dropdown bhk-dropdown">
                                {BHK_OPTIONS.map((bhk) => (
                                  <label
                                    className="checkbox-option"
                                    key={bhk}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={bhkTypes.includes(bhk)}
                                      onChange={() =>
                                        toggleBhk(bhk)
                                      }
                                    />

                                    <span>{bhk}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="filter-wrapper status-wrapper">
                            <button
                              type="button"
                              className="filter-select"
                              aria-label="Property Status"
                              aria-expanded={showPropertyStatus}
                              onClick={() => {
                                setShowBhk(false);
                                setShowPropertyStatus((previous) => !previous);
                              }}
                              onKeyDown={(event) => {
                                if (event.key === "Escape") setShowPropertyStatus(false);
                              }}
                            >
                              <span>{propertyStatus === "Ready to Move" ? "Ready" : propertyStatus || "Property Status"}</span>
                              <ChevronDown size={19} aria-hidden="true" />
                            </button>
                            {showPropertyStatus && (
                              <div className="floating-dropdown property-status-dropdown"
                                onKeyDown={(event) => {
                                  if (event.key === "Escape") {
                                    setShowPropertyStatus(false);
                                    event.currentTarget.previousElementSibling?.focus();
                                  }
                                }}>
                                {[["Under Construction", "Under Construction"], ["Ready to Move", "Ready"]].map(([value, label]) => (
                                  <button type="button" key={value}
                                    aria-pressed={propertyStatus === value}
                                    onClick={(event) => {
                                      setPropertyStatus(value);
                                      event.currentTarget.parentElement.previousElementSibling?.focus();
                                      setShowPropertyStatus(false);
                                    }}>
                                    {label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          <label className="builder-option">
                            <input
                              type="checkbox"
                              checked={newBuilderProjects}
                              onChange={(event) =>
                                setNewBuilderProjects(
                                  event.target.checked
                                )
                              }
                            />

                            <span>New Builder Projects</span>
                          </label>
                        </>
                      ) : (
                        <div className="land-hint">
                          Search available land and plots in {city}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </form>

              {message && (
                <div className="status-message" role="status">
                  <span>{message}</span>

                  <button
                    type="button"
                    aria-label="Dismiss message"
                    onClick={() => setMessage("")}
                  >
                    <X size={17} />
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {currentPage !== "post-property-details" && (
          <Footer
            hidePromotionalSections={["post-property", "subscription"].includes(currentPage)}
          />
        )}

      {renderLoginModal()}

      <button
        className="page-dismiss"
        type="button"
        aria-label="Close open dropdowns"
        hidden={
          !showCities &&
          !showLocalities &&
          !showBhk &&
          !showPropertyStatus &&
          !showMenu &&
          !showCommercialPropertyType
        }
        onClick={() => {
          setShowCities(false);

          setShowLocalities(false);

          setShowBhk(false);
    setShowPropertyStatus(false);

          setShowMenu(false);

          setShowCommercialPropertyType(false);

          setShowProfileMenu(false);
        }}
      />
    </div>
  );
}

function LoginPhoneForm({ onLoginSuccess, initialPhone = "", initialProfile = {} }) {
  const [phone, setPhone] = useState(initialPhone);

  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);

  const [needsProfile, setNeedsProfile] = useState(false);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);

  const [testOtp, setTestOtp] = useState("");

  async function handleContinue(event) {
    event.preventDefault();

    setError("");

    setSuccess("");

    setTestOtp("");

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");

      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${AUTH_URL}/request-otp`,
        { phone }
      );

      setOtpSent(true);

      if (response.data.testOtp) {
        setTestOtp(String(response.data.testOtp));

        setSuccess(
          "OTP generated. Use the development OTP shown below."
        );
      } else {
        setSuccess(
          response.data.message ||
            "OTP requested successfully. Check your mobile."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not request OTP. Check your backend and MongoDB."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();

    setError("");

    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the 6-digit OTP.");

      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${AUTH_URL}/verify-otp`,
        { phone, otp }
      );

      const { token, user } = response.data;

      if (!token) {
        throw new Error(
          "The backend did not return an authentication token."
        );
      }

      localStorage.setItem("nobrokerToken", token);

      const currentUser = user || { phone };

      localStorage.setItem(
        "nobrokerUser",
        JSON.stringify(currentUser)
      );

      if (
        user?.profileCompleted === false ||
        (!user?.name && !user?.fullName)
      ) {
        setName(user?.name || user?.fullName || initialProfile.name || "");

        setEmail(user?.email || initialProfile.email || "");

        setNeedsProfile(true);

        return;
      }

      onLoginSuccess(currentUser);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProfile(event) {
    event.preventDefault();

    setError("");

    setSuccess("");

    if (!name.trim()) {
      setError("Please enter your name.");

      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");

      return;
    }

    const token = localStorage.getItem("nobrokerToken");

    setLoading(true);

    try {
      const response = await axios.put(
        `${AUTH_URL}/profile`,
        {
          name: name.trim(),

          email: email.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const savedUser = {
        ...JSON.parse(
          localStorage.getItem("nobrokerUser") || "{}"
        ),

        ...(response.data.user || {}),

        name: name.trim(),

        email: email.trim(),

        phone,

        profileCompleted: true,
      };

      localStorage.setItem(
        "nobrokerUser",
        JSON.stringify(savedUser)
      );

      onLoginSuccess(savedUser);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    setError("");

    setSuccess("");

    setTestOtp("");

    setLoading(true);

    try {
      const response = await axios.post(
        `${AUTH_URL}/request-otp`,
        { phone }
      );

      if (response.data.testOtp) {
        setTestOtp(String(response.data.testOtp));
      }

      setSuccess(
        response.data.message ||
          "OTP requested. Use the latest OTP returned by the backend."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not resend OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function changePhone() {
    setOtpSent(false);

    setNeedsProfile(false);

    setOtp("");

    setTestOtp("");

    setError("");

    setSuccess("");
  }

  return (
    <div className="nb-login-right">
      <h3>
        {needsProfile
          ? "Provide your name and email"
          : otpSent
            ? "Verify your mobile number"
            : "Enter phone to continue"}
      </h3>

      {needsProfile ? (
        <form onSubmit={handleSaveProfile}>
          <p className="nb-profile-phone">
            Mobile number: +91 {phone}

            <button type="button" onClick={changePhone}>
              Change Phone
            </button>
          </p>

          <label
            className="nb-profile-label"
            htmlFor="nb-profile-name"
          >
            Your name
          </label>

          <input
            id="nb-profile-name"
            className="nb-profile-input"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
          />

          <label
            className="nb-profile-label"
            htmlFor="nb-profile-email"
          >
            Email address
          </label>

          <input
            id="nb-profile-email"
            className="nb-profile-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />

          {error && <p className="nb-login-error">{error}</p>}

          <button
            className="nb-login-continue"
            type="submit"
            disabled={loading}
          >
            {loading ? "Saving profile..." : "Continue"}
          </button>
        </form>
      ) : !otpSent ? (
        <form onSubmit={handleContinue}>
          <div className="nb-phone-input">
            <span className="nb-india-flag">🇮🇳</span>

            <span className="nb-country-code">+91</span>

            <span className="nb-country-arrow">
              <ChevronDown size={17} />
            </span>

            <span className="nb-phone-divider" />

            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="Enter Mobile Number"
              value={phone}
              onChange={(event) => {
                setPhone(
                  event.target.value.replace(/\D/g, "").slice(0, 10)
                );

                setError("");

                setSuccess("");
              }}
              aria-label="Enter mobile number"
              maxLength={10}
            />
          </div>

          {error && <p className="nb-login-error">{error}</p>}

          {success && <p className="nb-login-success">{success}</p>}

          <button
            className="nb-login-continue"
            type="submit"
            disabled={loading}
          >
            {loading ? "Requesting OTP..." : "Continue"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <p className="nb-otp-note">
            Enter the 6-digit OTP for +91 {phone}.
          </p>

          <div
            className="nb-otp-boxes"
            role="group"
            aria-label="Six digit OTP"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <input
                key={index}
                id={`nb-otp-${index}`}
                className="nb-otp-box"
                type="text"
                inputMode="numeric"
                autoComplete={
                  index === 0 ? "one-time-code" : "off"
                }
                aria-label={`OTP digit ${index + 1}`}
                maxLength={1}
                value={otp[index] || ""}
                onChange={(event) => {
                  const digit = event.target.value
                    .replace(/\D/g, "")
                    .slice(-1);

                  const next = otp.split("");

                  next[index] = digit;

                  const joined = Array.from(
                    { length: 6 },
                    (_, i) => next[i] || ""
                  ).join("");

                  setOtp(joined);

                  setError("");

                  if (digit && index < 5) {
                    document
                      .getElementById(`nb-otp-${index + 1}`)
                      ?.focus();
                  }
                }}
                onKeyDown={(event) => {
                  if (
                    event.key === "Backspace" &&
                    !otp[index] &&
                    index > 0
                  ) {
                    document
                      .getElementById(`nb-otp-${index - 1}`)
                      ?.focus();
                  }
                }}
                onPaste={(event) => {
                  const pasted = event.clipboardData
                    .getData("text")
                    .replace(/\D/g, "")
                    .slice(0, 6);

                  if (pasted) {
                    event.preventDefault();

                    setOtp(pasted);

                    document
                      .getElementById(
                        `nb-otp-${Math.min(pasted.length, 5)}`
                      )
                      ?.focus();
                  }
                }}
              />
            ))}
          </div>

          {testOtp && (
            <p className="nb-otp-note">
              <strong>Development OTP: {testOtp}</strong>

              <br />

              This OTP is displayed for local testing only.
            </p>
          )}

          {error && <p className="nb-login-error">{error}</p>}

          {success && <p className="nb-login-success">{success}</p>}

          <button
            className="nb-login-continue"
            type="submit"
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            className="nb-login-back"
            type="button"
            onClick={changePhone}
          >
            Change mobile number
          </button>

          <button
            className="nb-login-back"
            type="button"
            onClick={handleResendOtp}
            disabled={loading}
          >
            Resend OTP
          </button>
        </form>
      )}

      {!needsProfile && (
        <p className="nb-login-terms">
          By clicking Continue, you agree to subscribe to NoBroker
          services, including updates and communications as per our{" "}
          <strong>Terms &amp; Conditions.</strong>

          <br />

          <br />

          For any issue/query please email{" "}
          <strong>assist@nobroker.in</strong>
        </p>
      )}
    </div>
  );
}

export default App;