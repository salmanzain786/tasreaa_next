import Select from "react-select";

// Country options with flags
const countryOptions = [
  {
    value: "us",
    label: "English",
    flag: "https://flagcdn.com/w40/us.png",
  },

  { value: "AR", label: "Arabic", flag: "https://flagcdn.com/w40/ae.png" },
];

// Custom SingleValue component (for selected country)
const SingleValue = ({ data }: any) => (
  <div
    style={{
      display: "flex",
      position: "absolute",
      left: "10px",
      alignItems: "center",
      gap: 8,
    }}
  >
    <img src={data.flag} alt="" style={{ width: 20, height: 15 }} />
    {data.label}
  </div>
);

// Custom Option component (for dropdown list)
const Option = (props: any) => {
  const { data, innerRef, innerProps } = props;
  return (
    <div
      ref={innerRef}
      {...innerProps}
      style={{ display: "flex", alignItems: "center", padding: 10 }}
    >
      <img
        src={data.flag}
        alt=""
        style={{ width: 20, height: 15, marginRight: 10 }}
      />
      {data.label}
    </div>
  );
};

const CountryDropdown = ({ onChange }: any) => {
  return (
    <Select
      options={countryOptions}
      onChange={onChange}
      defaultValue={countryOptions[0]}
      components={{ SingleValue, Option }}
      placeholder="Select a country"
      styles={{
        control: (base) => ({
          ...base,
          background: "transparent",
          border: "none",
          width: 120,
          minHeight: "40px", // Adjust height to remove extra space
        }),
        valueContainer: (base) => ({
          ...base,
          padding: "0px 8px", // Reduce padding
          color: "#fff",
        }),
        singleValue: (base) => ({
          ...base,
          display: "flex",
          alignItems: "center",
        }),
        dropdownIndicator: (base) => ({
          ...base,
          color: "#fff",
          padding: 0,
        }),
        indicatorSeparator: (base) => ({
          ...base,
          width: 0,
        }),
      }}
    />
  );
};

export default CountryDropdown;
