import React, { useState } from "react";

function Contacts({ onSubmit }) {
  const states = {
    Gujarat: ["Surat", "Ahmedabad", "Vadodara"],
    Maharashtra: ["Pune", "Mumbai"],
    Rajasthan: ["Jaipur", "Udaipur"],
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    msg: "",
    state: "",
    city: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    const updatedForm = { ...form, [name]: value };

    if (name === "state") {
      updatedForm.city = "";
    }
    setForm(updatedForm);
  };

  const validate = () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.state ||
      !form.city ||
      !form.msg
    ) {
      return "All fields are required";
    }

    if (!form.email.includes("@") || form.email.includes(".")) {
      return "Invalid email";
    }

    if (!form.phone.startsWith("91")) {
      return "Phone must start with 91";
    }

    if (form.phone.length !== 12) {
      return "Phone must be 12 digits (91 + 10 numbers)";
    }

    for (let ch of form.phone) {
      if (ch < "0" || ch > "9") {
        return "Phone must contain numbers only";
      }
    }

    return "";
  };

  // ==== SUBMIT ====
  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setError("");
    onSubmit(form);

    // Reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      state: "",
      city: "",
      msg: "",
    });
  };

  return (
    <div>
      <h3>Contact Form</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />

        <input
          name="phone"
          placeholder="Phone (91XXXXXXXXXX)"
          value={form.phone}
          onChange={handleChange}
        />
        <br />

        {/* State Dropdown */}
        <select name="state" value={form.state} onChange={handleChange}>
          <option value="">Select State</option>
          {Object.keys(states).map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <br />

        {/* City Dropdown */}
        <select
          name="city"
          value={form.city}
          onChange={handleChange}
          disabled={!form.state}
        >
          <option value="">Select City</option>
          {form.state &&
            states[form.state].map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
        </select>
        <br />

        <textarea
          name="msg"
          placeholder="Message"
          value={form.msg}
          onChange={handleChange}
        ></textarea>
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default Contacts;
