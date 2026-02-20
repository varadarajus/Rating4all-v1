import React, { useState } from "react";

const GigworkersDetails = () => {
  const [formData, setFormData] = useState({
    worker_name: "",
    gender: "",
    date_of_birth: "",
    skill_type: "",
    vehicle_type: "",
    vehicle_details: "",
    license_number: "",
    aadhaar_number: "",
    pan_number: "",
    experience_years: "",
    upi_id: "",
    contact_info: "",
    address: "",
    are_you_indian: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "pan_number"
          ? value.toUpperCase().trim()
          : value.trim(),
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const aadhaarRegex = /^\d{12}$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    const upiRegex = /^[\w.-]{2,}@[a-zA-Z]{3,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.worker_name) newErrors.worker_name = "Name is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.date_of_birth) newErrors.date_of_birth = "DOB is required";
    if (!formData.skill_type) newErrors.skill_type = "Skill type is required";
    if (!aadhaarRegex.test(formData.aadhaar_number))
      newErrors.aadhaar_number = "Aadhaar must be exactly 12 digits";
    if (!panRegex.test(formData.pan_number))
      newErrors.pan_number = "Invalid PAN format (ABCDE1234F)";
    if (!formData.contact_info)
      newErrors.contact_info = "Phone number is required";
    else if (!phoneRegex.test(formData.contact_info))
      newErrors.contact_info = "Invalid phone number";
    if (formData.upi_id && !upiRegex.test(formData.upi_id))
      newErrors.upi_id = "Invalid UPI ID";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.are_you_indian)
      newErrors.are_you_indian = "Please select an option";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/gigworker", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.status === 409) {
        alert(data.message);
        return;
      }

      if (!response.ok) {
        alert(data.message || "Submission failed");
        return;
      }

      alert("Gig worker profile created successfully");

      // Reset form
      setFormData({
        worker_name: "",
        gender: "",
        date_of_birth: "",
        skill_type: "",
        vehicle_type: "",
        vehicle_details: "",
        license_number: "",
        aadhaar_number: "",
        pan_number: "",
        experience_years: "",
        upi_id: "",
        contact_info: "",
        address: "",
        are_you_indian: "",
      });

      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  const fieldStyle = {
    width: "100%",
    height: "42px",
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const errorStyle = {
    color: "red",
    fontSize: "12px",
    marginTop: "-8px",
  };

  const buttonStyle = {
    height: "45px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  return (
    <div style={{ fontFamily: "Arial", paddingBottom: "40px" }}>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>
        Gig Worker Registration
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "380px",
          margin: "auto",
          background: "#f9f9f9",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <input
          name="worker_name"
          placeholder="Full Name"
          value={formData.worker_name}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.worker_name && <span style={errorStyle}>{errors.worker_name}</span>}

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && <span style={errorStyle}>{errors.gender}</span>}

        <input
          type="date"
          name="date_of_birth"
          value={formData.date_of_birth}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.date_of_birth && <span style={errorStyle}>{errors.date_of_birth}</span>}

        <select
          name="skill_type"
          value={formData.skill_type}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">Skill Type</option>
          <option value="delivery">Delivery Items</option>
          <option value="rideshare">Ride Share</option>
          <option value="electrician">Electrician</option>
          <option value="carpenter">Carpenter</option>
          <option value="room cleaner-decoration">Room Cleaner / Decoration</option>
          <option value="mechanic">Vehicle Mechanic</option>
        </select>
        {errors.skill_type && <span style={errorStyle}>{errors.skill_type}</span>}

        <select
          name="vehicle_type"
          value={formData.vehicle_type}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">Vehicle Type</option>
          <option value="bike">Bike</option>
          <option value="car">Car</option>
          <option value="auto">Auto</option>
          <option value="scooty">Scooty</option>
        </select>

        <input
          name="vehicle_details"
          placeholder="Vehicle Details"
          value={formData.vehicle_details}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="license_number"
          placeholder="License Number"
          value={formData.license_number}
          onChange={handleChange}
          style={fieldStyle}
        />

        <input
          name="aadhaar_number"
          placeholder="Aadhaar Number"
          value={formData.aadhaar_number}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.aadhaar_number && <span style={errorStyle}>{errors.aadhaar_number}</span>}

        <input
          name="pan_number"
          placeholder="PAN Number"
          value={formData.pan_number}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.pan_number && <span style={errorStyle}>{errors.pan_number}</span>}

        <select
          name="experience_years"
          value={formData.experience_years}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">Experience (Years)</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5+</option>
        </select>

        <input
          name="upi_id"
          placeholder="UPI ID"
          value={formData.upi_id}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.upi_id && <span style={errorStyle}>{errors.upi_id}</span>}

        <input
          name="contact_info"
          placeholder="Contact Number"
          value={formData.contact_info}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.contact_info && <span style={errorStyle}>{errors.contact_info}</span>}

        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.address && <span style={errorStyle}>{errors.address}</span>}

        <select
          name="are_you_indian"
          value={formData.are_you_indian}
          onChange={handleChange}
          style={fieldStyle}
        >
          <option value="">Indian Citizen?</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
        {errors.are_you_indian && <span style={errorStyle}>{errors.are_you_indian}</span>}

        <button
          type="submit"
          style={{
            ...buttonStyle,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default GigworkersDetails;