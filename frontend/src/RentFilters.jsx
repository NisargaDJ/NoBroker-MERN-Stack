
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const RENT_PROPERTY_TYPES = [
  "Full House",
  "PG / Hostel",
  "Flatmates",
];

const BHK_OPTIONS = [
  "1 RK",
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "4+ BHK",
];

const PG_TENANT_OPTIONS = ["Male", "Female", "Anyone"];
const PG_ROOM_OPTIONS = [
  "Single Room",
  "Double Sharing",
  "Triple Sharing",
  "Four Sharing",
];

const FLATMATE_TENANT_OPTIONS = ["Male", "Female"];
const FLATMATE_ROOM_OPTIONS = ["Single Room", "Shared Room"];

function MultiSelectDropdown({
  label,
  options,
  selectedValues,
  onChange,
}) {
  const [open, setOpen] = useState(false);

  function toggleOption(option) {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter((item) => item !== option));
    } else {
      onChange([...selectedValues, option]);
    }
  }

  return (
    <div className="rent-filter-dropdown">
      <button
        type="button"
        className="rent-filter-select"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
      >
        <span>
          {selectedValues.length > 0
            ? selectedValues.join(", ")
            : label}
        </span>

        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="rent-filter-menu">
          {options.map((option) => (
            <label
              className="rent-filter-checkbox-option"
              key={option}
            >
              <input
                type="checkbox"
                checked={selectedValues.includes(option)}
                onChange={() => toggleOption(option)}
              />

              <span>{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

function SingleSelectDropdown({
  label,
  options,
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rent-filter-dropdown">
      <button
        type="button"
        className="rent-filter-select"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
      >
        <span>{value || label}</span>
        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="rent-filter-menu">
          {options.map((option) => (
            <button
              type="button"
              className={`rent-filter-option ${
                value === option ? "selected" : ""
              }`}
              key={option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              <span>{option}</span>
              {value === option && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function RentFilters({
  propertyType,
  setPropertyType,
  bhkTypes,
  setBhkTypes,
  tenantType,
  setTenantType,
  roomType,
  setRoomType,
}) {
  const isFlatmates = propertyType === "Flatmates";
  const isPG = propertyType === "PG / Hostel";

  const tenantOptions = isPG
    ? PG_TENANT_OPTIONS
    : FLATMATE_TENANT_OPTIONS;

  const selectedTenantTypes = tenantType
    ? tenantType.split(", ").filter(Boolean)
    : [];

  function handleTenantChange(values) {
    setTenantType(values.join(", "));
  }

  return (
    <div className="rent-filters">
      <div className="rent-property-types">
        {RENT_PROPERTY_TYPES.map((type) => (
          <label className="rent-radio-option" key={type}>
            <input
              type="radio"
              name="rentPropertyType"
              value={type}
              checked={propertyType === type}
              onChange={() => {
                setPropertyType(type);
                setTenantType("");
                setRoomType("");
                setBhkTypes([]);
              }}
            />

            <span className="rent-custom-radio" />
            <span>{type}</span>
          </label>
        ))}
      </div>

      <div className="rent-filter-controls">
        {propertyType === "Full House" && (
          <MultiSelectDropdown
            label="BHK Type"
            options={BHK_OPTIONS}
            selectedValues={bhkTypes}
            onChange={setBhkTypes}
          />
        )}

        {isPG && (
          <>
            <SingleSelectDropdown
              label="Tenant Type"
              options={PG_TENANT_OPTIONS}
              value={tenantType}
              onChange={setTenantType}
            />

            <SingleSelectDropdown
              label="Room Type"
              options={PG_ROOM_OPTIONS}
              value={roomType}
              onChange={setRoomType}
            />
          </>
        )}

        {isFlatmates && (
          <>
            <MultiSelectDropdown
              label="Tenant Type"
              options={tenantOptions}
              selectedValues={selectedTenantTypes}
              onChange={handleTenantChange}
            />

            <SingleSelectDropdown
              label="Room Type"
              options={FLATMATE_ROOM_OPTIONS}
              value={roomType}
              onChange={setRoomType}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default RentFilters;
