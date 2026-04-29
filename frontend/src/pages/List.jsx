import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

export default function List() {
  const [data, setData] = useState([]);
  const location = useLocation();
  const message = location.state?.message;

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/real-estates")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const deleteItem = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/real-estates/${id}`).then(() => {
      setData(data.filter((item) => item.id !== id));
    });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Real Estate List</h2>
        <Link to="/create" className="btn btn-success">Add</Link>
      </div>

      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>City</th>
            <th>Country</th>
            <th style={{ width: "220px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.real_estate_type}</td>
              <td>{item.city}</td>
              <td>{item.country}</td>
              <td>
                <Link
                  className="btn btn-primary btn-sm me-2"
                  to={`/show/${item.id}`}
                >
                  Show
                </Link>

                <Link
                  className="btn btn-warning btn-sm me-2"
                  to={`/edit/${item.id}`}
                >
                  Update
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteItem(item.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}