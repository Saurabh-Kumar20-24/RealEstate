import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Create() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // clear field error
    setErrors({ ...errors, [e.target.name]: null });
    setApiError("");
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/real-estates", form);
      navigate("/",{ state: { message: "Property added successfully" } });
    } catch (err) {
      if (err.response) {
        if (err.response.status === 422) {
          setErrors(err.response.data.errors || {});
          setApiError(err.response.data.error || "");
        }
      }
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Add Real Estate</h3>

      {apiError && <div className="alert alert-danger">{apiError}</div>}

      <form onSubmit={submit}>
        <div className="row">

          <div className="col-md-6 mb-3">
            <label className="form-label">Name</label>
            <input
              name="name"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Type</label>
            <select
              name="real_estate_type"
              className={`form-select ${errors.real_estate_type ? "is-invalid" : ""}`}
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="house">House</option>
              <option value="department">Department</option>
              <option value="land">Land</option>
              <option value="commercial_ground">Commercial</option>
            </select>
            {errors.real_estate_type && (
              <div className="invalid-feedback">{errors.real_estate_type[0]}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Street</label>
            <input
              name="street"
              className={`form-control ${errors.street ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.street && <div className="invalid-feedback">{errors.street[0]}</div>}
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">External No</label>
            <input
              name="external_number"
              className={`form-control ${errors.external_number ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.external_number && (
              <div className="invalid-feedback">{errors.external_number[0]}</div>
            )}
          </div>

          {["department", "commercial_ground"].includes(form.real_estate_type) && (
            <div className="col-md-3 mb-3">
              <label className="form-label">Internal No</label>
              <input
                name="internal_number"
                className={`form-control ${errors.internal_number ? "is-invalid" : ""}`}
                onChange={handleChange}
              />
              {errors.internal_number && (
                <div className="invalid-feedback">{errors.internal_number[0]}</div>
              )}
            </div>
          )}

          <div className="col-md-6 mb-3">
            <label className="form-label">Neighbourhood</label>
            <input
              name="neighbourhood"
              className={`form-control ${errors.neighbourhood ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.neighborhood && (
              <div className="invalid-feedback">{errors.neighborhood[0]}</div>
            )}
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">City</label>
            <input
              name="city"
              className={`form-control ${errors.city ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.city && <div className="invalid-feedback">{errors.city[0]}</div>}
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Country</label>
            <input
              name="country"
              className={`form-control ${errors.country ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.country && <div className="invalid-feedback">{errors.country[0]}</div>}
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Rooms</label>
            <input
              type="number"
              name="rooms"
              className={`form-control ${errors.rooms ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.rooms && <div className="invalid-feedback">{errors.rooms[0]}</div>}
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Bathrooms</label>
            <input
              type="number"
              step="0.1"
              name="bathrooms"
              className={`form-control ${errors.bathrooms ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.bathrooms && (
              <div className="invalid-feedback">{errors.bathrooms[0]}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Comments</label>
            <input
              name="comments"
              className={`form-control ${errors.comments ? "is-invalid" : ""}`}
              onChange={handleChange}
            />
            {errors.comments && (
              <div className="invalid-feedback">{errors.comments[0]}</div>
            )}
          </div>
        </div>

        <button className="btn btn-success">Save</button>
      </form>
    </div>
  );
}