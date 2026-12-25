import { useState } from "react";
import "./Footer.css";

const shortcuts = [
  ["/images/builder-project.png", "Builder Projects", "New"],
  ["/images/sale-agreement.png", "Sale Agreement", "New"],
  ["/images/home-loan.png", "Home Loan", ""],
  ["/images/property-legal-services.png", "Property Legal Services", ""],
  ["/images/home-interiors.svg", "Home Interiors", "Sale is live!"],
  ["/images/nobroker-for-NRIs.png", "NoBroker For NRIs", ""],
];

const benefits = [
  {
    image: "/images/avoid-brokers.png",
    title: "Avoid Brokers",
    description:
      "We directly connect you to verified owners to save brokerage",
  },
  {
    image: "/images/free-listing.png",
    title: "Free Listing",
    description: "Easy listing process. Also using WhatsApp",
  },
  {
    image: "/images/shortlist-without-visit.png",
    title: "Shortlist without Visit",
    description: "Extensive information makes it easy",
  },
  {
    image: "/images/rental-agreement.png",
    title: "Rental Agreement",
    description: "Assistance in creating Rental agreement & Paper work",
  },
];

const reviews = [
  {
    initials: "SR",
    name: "Shubham Raibhandar",
    title: "Helps us to find good properties",
    text: "The site really helps us to find good properties in the least amount of time without any headache of brokerage. I was so scared in Pune due to the issues of high deposit as well as brokerage. But then I found NoBroker.",
  },
  {
    initials: "LD",
    name: "Lisa Das",
    title: "It's a nice experience",
    text: "It was a nice experience with NoBroker. They helped me to find a new home to stay as it was difficult for me, as an individual, to find a home with friendly roommates. Thankfully NoBroker helped me to get one with all kind of facilities.",
  },
  {
    initials: "K",
    name: "Kishore",
    title: "Found Great Place to Stay via NoBroker",
    text: "NoBroker provides a great place to stay with safe environment. If they show you something about property that is always same as it. No fake pictures.",
  },
];

const localities = [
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
];

const directoryCategories = [
  "Properties & Flats for Sale",
  "Flats for Rent",
  "PG / Hostels",
  "Flatmates",
  "Miscellaneous",
  "Commercial",
  "New Projects & Plots",
  "Independent Houses & Villas",
];

const cityDirectory = [
  {
    title: "Flats for Sale in Bangalore",
    links: [
      "Flats for Sale in Koramangala",
      "Flats for Sale in Marathahalli",
      "Flats for Sale in HSR Layout",
      "Flats for Sale in Whitefield",
      "Flats for Sale in Indira Nagar",
      "Flats for Sale in Bellandur",
      "Flats for Sale in Chandra Layout",
      "Flats for Sale in J. P. Nagar",
      "Flats for Sale in BTM Layout",
      "Flats for Sale in Jayanagar",
      "Flats for Sale in Bangalore Below 45 Lakhs",
      "Flats for Sale in Bangalore Below 50 Lakhs",
      "Flats For Sale Below 60 Lakhs in Bangalore",
      "Flats For Sale Below 70 Lakhs in Bangalore",
      "Flats For Sale Below 80 Lakhs in Bangalore",
      "Flats For Sale Below 90 Lakhs in Bangalore",
      "Properties for Sale in Bangalore",
      "Properties For Sale In Koramangala",
      "Properties For Sale In Yelahanka",
      "Independent Floor for Sale in Bangalore",
      "Bank Auction Properties for Sale in Bangalore",
    ],
  },
  {
    title: "Flats for Sale in Mumbai",
    links: [
      "House For Sale In Mumbai",
      "Flats for Sale in Andheri West",
      "Flats for Sale in Andheri East",
      "Flats for Sale in Malad West",
      "Flats for Sale in Navi Mumbai",
      "Flats for Sale in Powai",
      "Flats for Sale in Thane West",
      "Flats for Sale in Mira Road East",
      "Flats for Sale in Kharghar",
      "Flats for Sale in Kandivali East",
      "Flats for Sale in Bandra West",
      "Flats For Sale Below 60 Lakhs In Mumbai",
      "Flats For Sale Below 70 Lakhs In Mumbai",
      "Flats For Sale Below 80 Lakhs In Mumbai",
      "Flats For Sale Below 90 Lakhs In Mumbai",
      "Flats For Sale Below 1 Cr In Mumbai",
      "Flats For Sale Below 2 Cr In Mumbai",
      "Properties for Sale in Mumbai",
      "Properties For Sale In Kharghar",
      "Properties For Sale In Bandra",
      "Independent Floor for Sale in Mumbai",
      "Bank Auction Properties for Sale in Mumbai",
    ],
  },
  {
    title: "Flats for Sale in Chennai",
    links: [
      "Villas for Rent in Chennai",
      "Villas for Rent in Kolathur",
      "Villas for Rent in Velachery",
      "House For Sale In Madhavaram",
      "Flats for Sale in Velachery",
      "Flats for Sale in Thiruvanmiyur",
      "Flats for Sale in Madipakkam",
      "Flats for Sale in Thoraipakkam",
      "Flats for Sale in Sholinganallur",
      "Flats for Sale in Medavakkam",
      "Flats for Sale in Mylapore",
      "Flats for Sale in Adyar",
      "Flats for Sale in T Nagar",
      "Flats for Sale in Perungudi",
      "Flats for Sale in Chennai Below 45 Lakhs",
      "Flats for Sale in Chennai Below 50 Lakhs",
      "Flats For Sale Below 60 Lakhs In Chennai",
      "Flats For Sale Below 70 Lakhs In Chennai",
      "Flats For Sale Below 80 Lakhs In Chennai",
      "Flats For Sale Below 90 Lakhs In Chennai",
      "Properties for Sale in Chennai",
      "Properties For Sale In Velachery",
      "Independent Floor for Sale in Chennai",
      "Bank Auction Properties for Sale in Chennai",
    ],
  },
  {
    title: "Flats for Sale in Pune",
    links: [
      "Flats for Sale in Wakad",
      "Flats for Sale in Kharadi",
      "Flats for Sale in Baner",
      "Flats for Sale in Hadapsar",
      "Flats for Sale in Aundh",
      "Flats for Sale in Kothrud",
      "Flats for Sale in Pimple Saudagar",
      "Flats for Sale in Viman Nagar",
      "Flats for Sale in Pimpri",
      "Flats for Sale in Hinjewadi",
      "Flats for Sale in Pune Below 45 Lakhs",
      "Flats for Sale in Pune Below 50 Lakhs",
      "Flats For Sale Below 60 Lakhs In Pune",
      "Flats For Sale Below 70 Lakhs In Pune",
      "Flats For Sale Below 80 Lakhs In Pune",
      "Flats For Sale Below 90 Lakhs In Pune",
      "Properties for Sale in Pune",
      "Properties For Sale In Hadapsar",
      "Properties For Sale In Kondhwa",
      "Independent Floor for Sale in Pune",
      "Bank Auction Properties for Sale in Pune",
    ],
  },
  {
    title: "Flats for Sale in Gurgaon",
    links: [
      "1 BHK Flats in Gurgaon",
      "2 BHK Flats in Gurgaon",
      "3 BHK Flats in Gurgaon",
      "4 BHK Flats in Gurgaon",
      "4+ BHK in Gurgaon",
      "Fully Furnished Flats in Gurgaon",
      "Semi Furnished Flats in Gurgaon",
      "Unfurnished Flats in Gurgaon",
      "Independent Floor for Sale in Gurgaon",
      "Independent Houses For Sale in Gurgaon",
      "Flats For Sale Below 60 Lakhs In Gurgaon",
      "Flats For Sale Below 70 Lakhs In Gurgaon",
      "Flats For Sale Below 80 Lakhs In Gurgaon",
      "Flats For Sale Below 90 Lakhs In Gurgaon",
      "Properties for Sale in Gurgaon",
      "Properties For Sale In Sector 31",
      "Properties For Sale In Sector 4",
    ],
  },
  {
    title: "Flats for Sale in Hyderabad",
    links: [
      "Flats for Sale in Banjara Hills",
      "Flats for Sale in Jubilee Hills",
      "Flats for Sale in Madhapur",
      "Flats for Sale in Kukatpally Housing Board Colony",
      "Flats for Sale in Hitech City",
      "Flats for Sale in Gachibowli",
      "Flats for Sale in Kukatpally",
      "Flats for Sale in Whitefields",
      "Flats for Sale in Himayath Nagar",
      "Flats for Sale in Sanath Nagar",
      "Flats for Sale in Hyderabad Below 45 Lakhs",
      "Flats for Sale in Hyderabad Below 50 Lakhs",
      "Flats For Sale Below 60 Lakhs In Hyderabad",
      "Flats For Sale Below 70 Lakhs In Hyderabad",
      "Flats For Sale Below 80 Lakhs In Hyderabad",
      "Flats For Sale Below 90 Lakhs In Hyderabad",
      "Properties for Sale in Hyderabad",
      "Properties For Sale In Gachibowli",
      "Properties For Sale In Kondapur",
      "Independent Floor for Sale in Hyderabad",
      "Bank Auction Properties for Sale in Hyderabad",
    ],
  },
  {
    title: "Flats for Sale in Delhi",
    links: [
      "Flats for Sale in Vasant Vihar",
      "Flats for Sale in Safdarjung Enclave",
      "Flats for Sale in Hauz Khas",
      "Flats for Sale in Greater Kailash",
      "Flats for Sale in Connaught Place",
      "Flats for Sale in Gulmohar Park",
      "Flats for Sale in Green Park Extension",
      "Flats for Sale in East of Kailash",
      "Flats for Sale in Panchsheel Park",
      "Flats for Sale in Lajpat Nagar I",
      "Flats for Sale in Delhi Below 45 Lakhs",
      "Flats for Sale in Delhi Below 50 Lakhs",
      "Flats For Sale Below 60 Lakhs In Delhi",
      "Flats For Sale Below 70 Lakhs In Delhi",
      "Flats For Sale Below 80 Lakhs In Delhi",
      "Flats For Sale Below 90 Lakhs In Delhi",
      "Properties for Sale in Delhi",
      "Properties For Sale In Hauz Khas",
      "Properties For Sale In Janakpuri",
      "Builder Floor for Sale in Delhi",
      "Builder Floor for Sale in Faridabad",
      "Builder Floor for Sale in Ghaziabad",
    ],
  },
  {
    title: "Flats for Sale in Noida",
    links: [
      "Flats For Sale In Noida Sector 62",
      "Flats For Sale In Noida Sector 50",
      "Flats For Sale In Sector 137 Noida",
      "Flats For Sale In Sector 75 Noida",
      "Flats For Sale In Sector 76 Noida",
      "Flats For Sale In Kendriya Vihar Sector 51 Noida",
      "Flats For Sale In Noida Sector 18",
      "Flats For Sale In Sector 107 Noida",
      "Flats For Sale In Sector 128 Noida",
      "Flats For Sale In Sector 150 Noida",
      "Flats for Sale in Greater Noida",
      "Flats For Sale Below 70 Lakhs In Noida",
      "Flats For Sale Below 80 Lakhs In Noida",
      "Flats For Sale Below 90 Lakhs In Noida",
      "Properties for Sale in Noida",
      "Properties For Sale In Noida Extension",
      "Properties For Sale In Sector 12 Noida",
      "Properties for Sale in Greater Noida",
      "Builder Floor for Sale in Greater Noida",
    ],
  },
];

const buyServices = [
  "Property Legal Services",
  "Interiors",
  "Sale Agreement",
  "NoBroker For NRI's",
  "New Builder Project",
  "Home Loan EMI Calculator",
  "Home Loan Balance Transfer",
  "Home Loan Eligibility Calculator",
  "Apply Home Loan",
  "Compare Home Loan Interest",
  "Property Buyers Forum",
  "Property Buyers Guide",
  "Property Seller Guide",
  "Home Loan Guide",
  "Home Loan Queries",
  "Home Renovation Guide",
  "Home Renovation Queries",
  "Interior Design Tips",
  "Interior Design Queries",
  "NRI RealEstae Guide",
  "NRI RealEstae Queries",
  "Realestate Vastu Guide",
  "Personal Loan Guide",
  "Personal Loan Queries",
  "Bill Payment Guide",
  "Realestate Legal Guide",
  "Realestate Legal Queries",
  "e-AASTHI BBMP",
  "Due Diligence Service",
];

const rentServices = [
  "Rental Agreement",
  "Pay Tuition Fee",
  "Refer and Earn",
  "Packers and Movers",
  "Property Management in India",
  "Home Services Questions",
  "Rent Services Questions",
  "Rent Calculator",
  "Property Rental Guide",
  "Landlord Guide",
  "Tenant Guide",
  "Packers and Movers Guide",
  "Packers and Movers queries",
  "Home Services",
  "Home Services Queries",
  "Painting Services",
  "Home Painting Guide",
  "Home Painting Queries",
  "Cleaning Services",
  "Kitchen Cleaning Services",
  "Sofa Cleaning Services",
  "Bathroom Cleaning Services",
  "Full House Cleaning Services",
  "Home Cleaning Guide",
  "AC Services",
  "Carpentry Services",
  "Carpentry Services Queries",
  "Electrician Services",
  "Electrician Services Queries",
  "Plumbing Services",
  "Plumbing Services Queries",
  "Lease Agreement",
  "Notary",
  "Notary Advocate",
  "Notary Affidavit",
];

const footerLinks = [
  "About Us",
  "Careers",
  "Terms & Conditions",
  "Privacy Policy",
  "Testimonials",
  "Sitemap",
  "FAQs",
];

function goToProperties() {
  window.location.href = "/?page=properties";
}

function Title({ children }) {
  return (
    <h2 className="nb-section-title">
      <span>{children}</span>
    </h2>
  );
}

function StoreBadge({ apple = false }) {
  const image = apple
    ? "/images/appstore.svg"
    : "/images/google%20play.png";

  return (
    <a
      className="nb-store-badge"
      href={
        apple
          ? "https://www.apple.com/app-store/"
          : "https://play.google.com/store"
      }
      target="_blank"
      rel="noreferrer"
    >
      <img
        src={image}
        alt={apple ? "Download on the App Store" : "Get it on Google Play"}
        className="nb-store-badge-image"
      />
    </a>
  );
}

function LinkGroup({ title, links }) {
  return (
    <section className="nb-directory-group">
      <h3>{title}</h3>
      <div className="nb-directory-links">
        {links.map((label) => (
          <a
            href="/?page=properties"
            key={label}
            onClick={(event) => {
              event.preventDefault();
              goToProperties();
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}

function ServiceBoxes({ title, services }) {
  return (
    <section className="nb-services-column">
      <h3>{title}</h3>
      <div className="nb-service-boxes">
        {services.map((service) => (
          <a
            href="/?page=properties"
            key={service}
            onClick={(event) => {
              event.preventDefault();
              goToProperties();
            }}
          >
            {service}
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Footer({ hidePromotionalSections = false }) {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="nb-home-bottom">
      {!hidePromotionalSections && (
  <>
      <section className="nb-owner-cta">
        <div className="nb-owner-heading">
          <span />
          Are you a Property Owner?
          <span />
        </div>
        <button
          onClick={() => alert("Property posting page coming soon.")}
        >
          Post Free Property Ad
        </button>
      </section>

      <section className="nb-loan-banner">
        <img className="nb-loan-icon" src="data:image/webp;base64,UklGRr4DAABXRUJQVlA4WAoAAAAgAAAAMwAAPwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg0AEAALAKAJ0BKjQAQAA+nUKbSKWkIqEmDiCwE4llAMpACB2OlzLG4FBfdocJYZRCYiIo49SfLtkEyi/T+/0RdmalUTrhKXOHDz2sCIfTJqZ1n5pBYvCEjhkm98yxWBXLbAAA/vDEE/7B6pYWn/UrfropGfXFzZDsffq5B8ZqBCGgkJ4oc3B5+2kuiIEe8Ysmwu2Z5WHVqRlt5hyjBj+2iz14ecRzueJKdM8DFfVNxdythaEGOvn1rWpB6mzyk/3FM8/HLsiuhmWkWLmAM5pvso4lhtTyUiiaJmI9Zt/G0MP7ypoKx1yEv5foPM+HebZTTQHhTwq3LHjrBNeuyoGSOZl6fa8LX9sNzeHFy62tzi7TuTQIbaxXrCw+Iy/VxfzWJ3SjwDxEejXJappImSOBMpdoi7+M28GN0bVlWOe72WDMwxkuank1Jh6eSpNWl0vCvSU2V3RkdKz4NZjEhjxWJj5ZK6ats+wxDKt7DFxdJ9OS2vnyqp54M2XoIqPyNsg7VBEyf5i2PsJtlgrFP+RL3qk+Eh9WuSr2ZM7btD/qC67iVeA0dSft9y4E9FjM4/ot3Boi/62p8CHSUOuX0yRselmWUwAIITFBMLhG+aeqyuXAgAAA" alt="" aria-hidden="true" style={{ border: "none", borderRadius: 0, objectFit: "contain" }} />
        <p>
          Do you know how much <strong>loan</strong> you can get? Get maximum
          with <strong>NoBroker</strong>
        </p>
        <button
          onClick={() => alert("Home loan eligibility page coming soon.")}
        >
          Check Eligibility
        </button>
      </section>

      {/* Starting service shortcuts */}
      <section className="nb-service-shortcuts">
        {shortcuts.map(([icon, label, badge]) => (
          <button
            className="nb-service-shortcut"
            key={label}
            onClick={() => alert(`${label} page coming soon.`)}
          >
            {badge && <span className="nb-shortcut-badge">{badge}</span>}
            <span className="nb-shortcut-icon">
              <img src={icon} alt={label} />
            </span>
            <span>{label}</span>
          </button>
        ))}
      </section>

      <section className="nb-benefits">
        <Title>Why Use NoBroker</Title>
        <div className="nb-benefit-grid">
          {benefits.map((benefit) => (
            <article className="nb-benefit" key={benefit.title}>
              <span className="nb-benefit-icon">
                <img src={benefit.image} alt={benefit.title} />
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nb-builder-assist">
        <Title>NoBroker Business Assist Plan For Builders</Title>
        <div className="nb-builder-content">
          <div className="nb-builder-illustration">
            <img
              src="/images/business-assist.png"
              alt="NoBroker Business Assist for Builders"
              className="nb-builder-assist-image"
            />
          </div>
          <div className="nb-builder-copy">
            <p>Get in touch with us to Sell or Rent Your Projects</p>
            <button
              onClick={() => alert("Builder enquiry form coming soon.")}
            >
              Enquire Now
            </button>
            <small>For Builder Enquiries: +91 91080 50400</small>
          </div>
        </div>
      </section>

      <section className="nb-difference">
        <Title>We Make A Difference</Title>
        <div className="nb-stats">
          <article>
            <div>₹130 cr+</div>
            <p>Brokerage saved monthly</p>
          </article>
          <article>
            <div>30 Lakh+</div>
            <p>Customers Connected Monthly</p>
          </article>
          <article>
            <div>2 Lakh+</div>
            <p>New Listings Monthly</p>
          </article>
        </div>
      </section>

      <section className="nb-testimonials">
        <h2>Our Customers Loves us</h2>
        <div className="nb-review-video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/0ChlgxhXVws"
            title="NoBroker Reviews - Why our customers love us?"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <div className="nb-review-grid">
          {reviews.map((review) => (
            <article className="nb-review-card" key={review.name}>
              <div className="nb-review-person">
                <span className="nb-review-avatar">{review.initials}</span>
                <div>
                  <strong>{review.name}</strong>
                  <div className="nb-stars">★★★★★</div>
                </div>
              </div>
              <h3>{review.title}</h3>
              <p>“{review.text}”</p>
            </article>
          ))}
        </div>

        <a
          className="nb-more-testimonials"
          href="https://www.nobroker.in/blog/nobroker-paid-services-reviews/"
          target="_blank"
          rel="noreferrer"
        >
          More Testimonials
        </a>
      </section>

      <section className="nb-app-promo">
        <div className="nb-phone-mockup">
          <img
            src="/images/mobile.png"
            alt="NoBroker mobile app"
            className="nb-mobile-app-image"
          />
        </div>
        <div className="nb-app-promo-copy">
          <h2>Find A New Home On The Go</h2>
          <h3>Download our app</h3>
          <p>Where convenience is at your fingertip</p>
          <div className="nb-store-row">
            <StoreBadge />
            <StoreBadge apple />
          </div>
        </div>
      </section>

      {/* Directory category tabs */}
        </>
)}
      <section className="nb-directory">
        <nav className="nb-directory-tabs" aria-label="Property categories">
          {directoryCategories.map((category, index) => (
            <button
              type="button"
              key={category}
              className={`nb-directory-tab ${
                activeCategory === index ? "active" : ""
              }`}
              onClick={() => setActiveCategory(index)}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="nb-directory-content">
          {activeCategory === 0 ? (
            <>
              <div className="nb-property-directory-grid">
                {cityDirectory.slice(0, 5).map((city) => (
                  <LinkGroup
                    key={city.title}
                    title={city.title}
                    links={city.links}
                  />
                ))}
              </div>

              <div className="nb-property-directory-grid nb-extra-city-grid">
                {cityDirectory.slice(5).map((city) => (
                  <LinkGroup
                    key={city.title}
                    title={city.title}
                    links={city.links}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="nb-property-directory-grid">
              {cityDirectory.slice(0, 5).map((city) => (
                <LinkGroup
                  key={`${activeCategory}-${city.title}`}
                  title={
                    activeCategory === 1
                      ? city.title.replace("Flats for Sale", "Flats for Rent")
                      : `${directoryCategories[activeCategory]} in ${city.title.replace("Flats for Sale in ", "")}`
                  }
                  links={city.links.map((link) =>
                    activeCategory === 1
                      ? link.replace("Flats for Sale", "Flats for Rent")
                      : link
                  )}
                />
              ))}
            </div>
          )}

          <LinkGroup
            title="Popular Localities in Bangalore"
            links={localities.map(
              (locality) => `Flats for Sale in ${locality}`
            )}
          />

          {/* NoBroker Services with individual grey boxes */}
          <section className="nb-services-directory">
            <h2>NoBroker Services</h2>
            <div className="nb-services-columns">
              <ServiceBoxes title="Buy" services={buyServices} />
              <ServiceBoxes title="Rent" services={rentServices} />
            </div>
          </section>
        </div>
      </section>

      <section className="nb-footer-actions">
        <div className="nb-footer-action">
          <h3>Find Property</h3>
          <p>Select from thousands of options, without brokerage.</p>
          <button onClick={goToProperties}>Find Now</button>
        </div>
        <div className="nb-footer-action">
          <h3>List Your Property</h3>
          <p>For Free. Without any brokerage.</p>
          <button
            onClick={() => alert("Property listing page coming soon.")}
          >
            Free Posting
          </button>
        </div>
      </section>

      <footer className="nb-footer">
        <nav className="nb-footer-links">
          {footerLinks.map((label) => (
            <a
              key={label}
              href="https://www.nobroker.in/"
              target="_blank"
              rel="noreferrer"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nb-footer-divider" />

        <div className="nb-footer-apps">
          <StoreBadge />
          <StoreBadge apple />
        </div>

        <div className="nb-footer-socials">
          <a href="https://www.facebook.com/nobrokercom" aria-label="Facebook"><img alt="" aria-hidden="true" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAIAAAAn5KxJAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAKEklEQVR4nNVayWtUSxev6Y7pdJuOSb6gogsjagYlKqhBF+K0EdGIA+78HwRx55/gXgKCS12E6FuIIKKChChCUIyiYIJTBjN0585V9RanU5Y93uQ9v4/vLJLuulV1fnXqzLcx5xz9PxD5XwNIS2xVs6WQVcfnfs6VjWCM4S/GmBCCELJtm1LK2Oo4/tow5dVLIYUUcoUQQr7vwyPOuRqsQ4QQwzBM06SUUkIRQpjgfx8oULFYVJ8VULQiv8bMMMYYG4ZhGAallFGGUsNd3UXAqYQQCCHTNNUgjDQkEHwURUIISilnnFJKJCGYNIRbU6Jwetg9iqI4jpMkAUxwy/p1E0LU55TSVWTbNmPMMIz6cKsDxRhLKQEW5xyAKmSV6qiDWy1QhBCl1DAMgEsprTqn+tVjjJMkCcMQBCmlTHm5ayPOOedcQayKtaaOSikBaxpOUso1CLKMOOeKXSXWcqDAr1AocM6TJAEdUI+qotE1FSEUxzGIH9ATQkzThH3UeeAvIQQ0Xu0AHGFtmcf97QtMiuMYUCZJIoQghGCM9SNWhUsIUSal6wnYIkxQIGAOHEwPDcC9JFRCddv6BVTN830fZgNvxQ80VVm9vhCmAT5KqQIESwghlFK1W5kUK00TuDPGGPkFj5XN8H0/DEP9gtCKEyCErF+/vlKWCKHp6elPnz69fv3648ePi4uLary3t7evr2/v3r2ZTAbYly4dE7Ti6mdnZys3BCPWhfrLPUkhwyj0fb9MZhhjxlgYhh0dHRjjOI5BPLDd9+/fh4eHHzx4oObra6Mosm27s7Ozq6trYGBg+/btbW1tURSpYAGHRBXqJKW0LMu2bcMwyoHGcRyGIeiTjpUQwhjzfb+zsxPkihAKguDr169v3ry5f//+ly9fdGesAwVPLIRoamryPO/SpUsnTpzo7OxU7AFoLaW3LMuyLDAPpm8KXl23dEWUUjAL27YRQj9+/BgaGhodHQ2CAFKNSk6wCkybcx4Ewd27d9++fXvx4sXu7u5MJlMSVQ2/Bqsg2CI9H1Uoq67BGEshAdDLly9v3rw5NjYGscR13VqcoiiCyJ4kSUdHByFkYmLi1q1br1690vObWpQkSRRFSZIgJVH1vVbChjEWUjDM3r9/Pzw8PD4+TgjhnDPGoigqFAqWZYHn830/n89TSrdu3ZrJZAzDKBaLMzMzYRguLCw4jjM5OXn79u22traNGzc2NzfXAQpBB7JYhrRL19PNsgWgD4uLi0+fPn327JmuZISQXC4Hfpcx1tHesWv3rs2bN/f09ORyOUqp53kzMzNDQ0NqyeTk5J07d65du1ZfopBvhGFo23YJaBRFtVACgY6Ojo7+9eAv27ZBNeGREAJGGGP5fH7Hjh2XL1/esnlLwhPIPovFouM4ZfczPj7+/PnzY0ePpcGKECJl4qw1G5z5yMjIUmEJPJQ+wfO8IAhs296wYcOFCxc2bdpEKLEsq+pWCCHTNC3LGh4e9gO/ck5VrAxViw1lIFzX5ZyPj49PTk6iakFfCJHL5aSUXV1dO3bsQAhFURSG4cjIyMzMzNzcHCQPuVwuCAKEUJIkU1NTcRy/evUK5jfEylCjDFLFvY8fP3qeVys1KdtXCPHmzZtHjx4VCoVCoRDHMdiDWgtWmB4ogWhWhyB2CyFev36dBiWgsW37w4cP8/PzQRBgjCGBQiteBWNsWRbn/MWLFw13Kx1MQa41A3IiKeWnT58qUaokSBFPOGW0WCwuLi4uLy9XbgWbmKbJOf/582dKoAQh5HkefMHVyPd9iLzz8/P6SsdxcrkcWsmeoiiyTMt1XS54EARCiGw229TUBIBs285ms3D7oBirSrQXFhYaS7SlpQXKurJxz/M8z2OM9fX1Xb9+HYwJHoVh2NzcfPbs2bNnz0J8+vbt240bN3TZQ9qQvsJpXKcyxqCgyefz+jiER875unXrHMdZWloq02DXdQ3DsG07k8lMTEzoEBXQ9HJt3HvyPC9JEvCRahCu23Vd0zSXlpZM0wRpRVEEloQx5pwzykzTtG37y5cv0GdRy/XKJA01bkDEcYwxLhaLO3fuHBsba25uDsMQ6lqQ9PT09IcPH8BB5vP5trY2yF1+/PjheR7Y0/z8fMJL+qPKss7/dPbt6vvXgIJ7klKCw6OUZjIZ0FpIGorF4tWrV6WUhmGcOXNmcHAQIcQT/uLFi4cPH87PzzuOMzU1Zds251zZaEdHhx/4/f39KYE2vnpVDfb19fX29vq+r8pwsN/l5eWFhYW5ubkwDBcXFyFyYoKnpqa+fv06Ozs7PT0NKGEfOPby8vL69esPHDiwOqB1rF5dcSaTOXbsGJQlcRxDyQaBuKWlxTAMSEEgOhBCstlsFEWQyEHBrpeanPODBw9ms9lVAHVdN6VSHzlyZP/+/RBUoGgBWJ7n2bYNCTLMhKeMMShFIIkBLkIIx3G6u7uPHz9eqzQoI8dxCEII+oBpFriOe+rUKfDzUCdUdTG6v4SOkN5yg+bC4ODgli1b0jBFCJmmSeBf/UYwoJFSUka7urquXLmSzWZBJcA+6iwEl64DbW1tPX/+/J49e9CK4BuSZVmlo4NEq2alKnhIKcEx7du37/r1611dXQprLQZVxXn06NHDhw+7rgvdnvoQFRgGbXlKKaVUtVPKpgIncOAIIUbZnv49ruvevXv3yZMnrut6nhfHcXt7e1NTE6wyTRMOD+0gxlgQBLt27Tp37tzu3bvBM9TPg4EwxrBn6cYJJoZhQMsJ/d5Mg+0g8aHGr/Genp729vb9+/ffu3dveno6DENCSBAEkD0JIWZnZ6Fv7ziO4zgDAwOnT5+Guk/ZXEOCvmkpcVYygEZK1WOBjuoiNwyjvb395MmT/f397969e/z48efPn5uamoQUWGDOeXNzc2tr67Zt2w4dOtTT0wNlAmMsjuOUxo40+8FJXEKW8CQMwyAIoELVUQIs13X1YpxSCl9t246iyDCMKIogjC0vL7e2tsKpVEuQc26apud569atS2lDwLQEVO89xUkMtY5uy6pDppRVWUbV3auOq4xJP3zlZ50IIY7jWKYF+Z3WdiTYYCVvqr+akVrLs6x5VlsWaQ9Qi6Azp1/s743cFazQOKkPZVWMV0sQgxhlKl2uaI0TbDAD6oc/h6M+QUZbNlglIGFSmheG4R99GVKVoDeIMa7ZGteJMaaw1umg/CGUjLEylKhO4qywQt/wv4C1DkpUP3EGrFAPrdbGV0v1UaI0b5elkAlPVEv2n2sC1AVqE9d1LcsCf6n/HqAMbqrX4LAe4OrdvzVjDYLAsizHcSzLMpiBSSlE/1OgCq6QAhq2AHfNPgF6T47jmKZZyiwrfluR1piq7E4wRZRgwhiD3GXNWFvzrfCBJ2nFtLpfQOjnFvIXRMhOKkGDFQJBykdI4/5hCdmar74MqE5CCvUyTm/s6FkSxjglxKpA/wamv9o6oJraVwAAAABJRU5ErkJggg==" style={{ width: "100%", height: "100%", display: "block", borderRadius: "50%", objectFit: "contain" }} /></a>
          <a href="https://x.com/nobrokercom" aria-label="Twitter"><img alt="" aria-hidden="true" src="data:image/png;base64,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" style={{ width: "100%", height: "100%", display: "block", borderRadius: "50%", objectFit: "contain" }} /></a>
          <a href="https://www.instagram.com/nobroker/" aria-label="Instagram"><img alt="" aria-hidden="true" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAIAAAAn5KxJAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAKZElEQVR4nNVaO2wcxRufx87s7tn3kHO2k9M5yCGhADmIw7IgBlFSIKCJAl2ooEFIgQ5aqCgSgURBBaJCNIgGiVcTlPBQiBTFR5TAyXIsYRNfbN+db3dn5/EvPt9mfI/1JhCk/1fYye7szG+++b7f9xhjpRT6fxByV6MxxvcJx77iZB8KKAnZszchhJQyjmMppdZaaw3PjTF4rxBCGGOcc8e5i0XvrH5XR2+0QQhpowGKUkoIEcex1toYAw9TPqeUJlgpoQghTLIe0XCgGONRS7ZarV3QxiilbC1mWs9SLaXUoU5GuCNPAY5Ya220sScKwzA7rEFJtielZIwxxiilxBCCSTrckRoFi1RSKa22t7ftlYb++x4k0S5jjBBCKU2Bm2bXxhip5P3jL1u7juOAdh3kDMU6HKgxRistlYzjOI7j+wR0KNxcLkcRzQxUG6WVUirhHXh+n3jU9ERr7boupdmAGm2kkmEYAu/Yfk0IIYTAE0JIwpEI3G4/k8UYR1GEMfY8byhXGGOCIDDGcMb7DKAfKKAEXSqllFJA3bBL2DSllBAipQRmgLMDlaQDjeM4l8txzmF+OyjAtmEMDO7DugfoIEqEEKUUJoKIEgTB2NiYMabdbjPGEk1nAVooFIIg6Ha74DqoR9h9FpVgdV13CFDbLmG7qMemidFQSvP5fBRFS0tLFy9evHDhAjwHY9gX6NGjRw8cOPDUU089/vjjuVwuGZ8EkT6sNtA7PGq0EbGAkJioE7A6jiOEqFQqCKFGo/HZZ59dvnxZay2EuDNRBj/TWmOMGWNzc3MnT56s1Wpa69XV1T2ArHny+Xzyag/ht9vtPpQgjuOALhuNxvvvv7+6uhpFUT6ft5krC1DXdbe2tgqFgjFmcnLyjTfeOHr0qNY6CIKh87iu6/s+mByxXwBKY0xfihTHMWNsY2Pj66+/vnnzJue8WCyC4e4Lzhbf9995551z584tLi7+/fffn3zyyc7Ojh32+kQIcedgUS8nQggBysEPoigKgqBer//www/gnsYYe5aMsrCwUKvVqtXqCy+8UC6XV1dXf/zxx5SjgFWklCjRaKfTaTab9iBiSaFQoJR+9dVXnU4HNgrWKYTodDphGCbkIqWcmpoql8ulUimfz4NxR1GU83Na6z///PPGjRtra2v1er3b7XY6nUuXLsG2hwpMKKU02jiol1+CDE3wgJw7nY591sYY13WLxSLnXEnV7rTn5uZqtdrDDz+MMQ7DcGVl5cqVK9euXRNCRCIihNTr9Y8//th13bW1tVarxTm/ceMGEHOKUqWUlFIn+b+Nte+JlNIY02w27eQc/BeytWKp+OZbb87MzFSrVaNNLGPP8xYWFp599tmlpaVPP/202Wx2u91yuby2thbHMYQ3KWWz2UwxdIgvcRw7ycLpFAgH0Wq1PM+zR+7s7DiOc+LEiVOnTs3MzGitu92u1np8fLzVahFCisXi/Pz8Y489du7cucuXL0dRFIahUsp13UKhAAzAGEtPvUGpThRFQO+AYKhpU0q11lBCJJSEMS4UCtPT02fOnFFKEUKCIGg0GteuXQOKPXLkyMLCgu/73W739ddff/fdd5eXl2EzSqlut5vL5cBR0qkN9LqrUdjTqA8SX+kbcODAgeeff95xHN/3V1dXv/322++///7WrVue5ymlpqenL168+NJLL01OTnqe9+KLL37wwQfAfbYKIQqkoEQIKaXIoEVml3w+Pz8/TzBBCH3xxRfffPPNysqKECIMQyHExsbG0tLSd999xzmHaHTo0CEwUDvzyhjSiA08ZVs2ZSRSqVTGxsZ2ujvr6+v1ej2O42KxWCqVIOpGUbS+vn7hwoXNzc04jvP5fK1W45wnrEcphUQsHSWsSzDGkBP0gbB3DFYCHyQKwBhPTk4CWd66dWt7e3tnZycMw263i3p1veM4f/3118rKClgtWHmr1RpFnKP0ZYwhYDTpGgWUg5UxpGoJ0TiOMzY2Rim1Z4uiCNgNyJUx5nleugqHCsloJUNlc3MTIeS67sTERLlchgQe7fW5Bx54YHJyknMupbx9+7bW2nEcuVcyAR3MW7PLyspKEASMsZmZmUcffdQYs7Gx0Rdm5ufnj8weIYREUbS1tSWEgMNRlmQCCr/uDe7y8vKvv/4aBAHG+PTp088991y1Wg3DMOfnpJSlUunpp58+ffq00ioMw0aj8dNPPwkhoLC5K69HCDkA8d7oqdlsfvnll4888ojv+1NTUy+//PLi4uL58+fjOOacHzt27Pjx457nMcbW19c///xz1HNZOH3w94y5ooP+QRHMOb958+aHH3746quvVioVz/MOHz586tQpCDngN0BSH3300S+//MI5HzpPFgAk47jBMZAsbm1t/fbbb2fPnr1+/XoQBMVicWJiIpfLQWbYbrfr9frZs2fPnz8/Pj6+Z+GeIlNSp2QhhJCDMeacAwGlhFCEUKVSEULYCTkUNHEcX7169b333qtUKrVa7fDhw+Pj41rr5eXlpaWl69evt9tt13WVUvb8kLIopSiltj/ZY5L0w/d9hxLqOI6dbQwFKoQ4ePDglStXkon6Nra+vt5sNq9evVqtVjc2NjjnYRBubW9BA4wxBkATZyCEtFqt2dnZfc8TamsHEwxAU/gM5nryySf/+OMPuxCztw41mta60WjAE8451HEJWdouC03dxcXFfQmHMcYZJwghgglgHfWBUoox9sQTT8zOzqbMSCl1XReSo06n02q1lFJRFI3qbFar1WeeeSZlQtRTJ9p1JoIhPxg1GoqBiYmJkydPlstlzjm4s03aoDZAFkURpB1QUQU9YYw5jgOp06FDh1555ZWpqakUZgSbAWAk2V/SnxkUKGs8z5ubm3v77bcfeughIYTv+3YBmKRCgz8TgeBEKX3wwQdfe+2148ePo14qPEqdyTnfaUBIKSGvGfxACOF5Xj6fB35YW1u7dOnSzz///Hv9992dmN18Bc4dSgZQnp0THTx4sFQqzc/PnzhxYnp6GiEUBAHUM0OBep7ned7utUQCVCm1vb09FCiAgC4kpJubm5tgjjAAnKkPKOjYfpV07cD9ofMK4dReLnGv8fFxxhj0y/e0dCA57+MpgA4N0b4NGOvKZpD/bLHf7lshoV4rpFwuO3S3U75H50mIG+TU+9RrHooSYlCfpvuNIwXrfyAYYykl5zyXyyWHDq+GWDFghbT8P4WJEEIIjBvudJS0Qqtto0m3DCHUDbrQLEB7M7Gkau0rce4ts+mDiBByXRfa533zj8wFIUkbGgXSC7F7k3SUKOVCLAkBYRja3/Sh/FecbF+UKEWjQHiDReO/rkuQdJRo1F3ondauVqbXUhNC2Nfx/RNlUK19Dondw7n5vg9OPCqi7n9fb7TRuzW9Tjr8g4jT+0dJfEosx/f95LqWEJKOMhPQPriQKPXB3f/zgTvpQqFACGEOQwhhgvctMLP+1QQmmCJKMEluGaWU2e/uQd+5XC55sttlMZpgkqUMvrs/1UjEZlzorEPXZFBsX/R9HyEE3T8IOVmY9R8BHTKp3p8KYEv3BvR/CNW+rbMgur0AAAAASUVORK5CYII=" style={{ width: "100%", height: "100%", display: "block", borderRadius: "50%", objectFit: "contain" }} /></a>
          <a href="https://www.linkedin.com/company/nobroker-com/" aria-label="LinkedIn"><img alt="" aria-hidden="true" src="data:image/png;base64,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" style={{ width: "100%", height: "100%", display: "block", borderRadius: "50%", objectFit: "contain" }} /></a>
          <a href="https://www.youtube.com/@nobrokerofficial" aria-label="YouTube"><img alt="" aria-hidden="true" src="data:image/png;base64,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" style={{ width: "100%", height: "100%", display: "block", borderRadius: "50%", objectFit: "contain" }} /></a>
        </div>

        <p className="nb-footer-copyright">
          © 2013–26 NoBroker Technologies Solutions Pvt. Ltd.
        </p>
      </footer>
    </div>
  );
}