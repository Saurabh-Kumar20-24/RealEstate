import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function Show() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/real-estates/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!data) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between">
          <h4 className="mb-0">{data.name}</h4>
          <Link to="/" className="btn btn-secondary btn-sm">Back</Link>
        </div>

        <div className="card-body">
          <div className="row">

            <div className="col-md-6 mb-2">
              <strong>Type:</strong> {data.real_estate_type}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Street:</strong> {data.street}
            </div>

            <div className="col-md-3 mb-2">
              <strong>External No:</strong> {data.external_number}
            </div>

            <div className="col-md-3 mb-2">
              <strong>Internal No:</strong> {data.internal_number || "-"}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Neighborhood:</strong> {data.neighborhood}
            </div>

            <div className="col-md-4 mb-2">
              <strong>City:</strong> {data.city}
            </div>

            <div className="col-md-2 mb-2">
              <strong>Country:</strong> {data.country}
            </div>

            <div className="col-md-3 mb-2">
              <strong>Rooms:</strong> {data.rooms}
            </div>

            <div className="col-md-3 mb-2">
              <strong>Bathrooms:</strong> {data.bathrooms}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Comments:</strong> {data.comments || "-"}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Created At:</strong> {data.created_at}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Updated At:</strong> {data.updated_at}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}