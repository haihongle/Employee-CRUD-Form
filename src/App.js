import React, { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    dob: "",
    gender: "",
    email: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.id || !formData.name) {
      alert("Vui lòng nhập đầy đủ ID và Name!");
      return;
    }

    if (editingId !== null) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === editingId ? formData : emp))
      );
      setEditingId(null);
    } else {
      setEmployees((prev) => [...prev, formData]);
    }
    setFormData({ id: "", name: "", dob: "", gender: "", email: "", address: "" });
  };

  const handleEdit = (id) => {
    const emp = employees.find((e) => e.id === id);
    setFormData(emp);
    setEditingId(id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa nhân viên này?")) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const handleSort = (field) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);

    setEmployees((prev) =>
      [...prev].sort((a, b) => {
        if (a[field] < b[field]) return order === "asc" ? -1 : 1;
        if (a[field] > b[field]) return order === "asc" ? 1 : -1;
        return 0;
      })
    );
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}> Employee Management</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "10px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "8px",
        }}
      >
        <input
          name="id"
          placeholder="ID"
          value={formData.id}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        <button type="submit" style={{ padding: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}>
          {editingId !== null ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      {employees.length > 0 && (
        <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>ID</th>
              <th onClick={() => handleSort("name")} style={{ cursor: "pointer" }}>
                Name {sortField === "name" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Date of Birth</th>
              <th>Gender</th>
              <th>Email</th>
              <th onClick={() => handleSort("address")} style={{ cursor: "pointer" }}>
                Address {sortField === "address" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.dob}</td>
                <td>{emp.gender}</td>
                <td>{emp.email}</td>
                <td>{emp.address}</td>
                <td>
                  <button onClick={() => handleEdit(emp.id)}>Edit</button>{" "}
                  <button
                    onClick={() => handleDelete(emp.id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {employees.length === 0 && (
        <p style={{ textAlign: "center", color: "#666" }}>
          Chưa có nhân viên nào được thêm.
        </p>
      )}
    </div>
  );
}

export default App;
