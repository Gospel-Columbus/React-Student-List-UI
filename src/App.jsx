import React, { useState, useEffect } from "react";
import "./index.css";

export default function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Alice Johnson", age: 16, class: "10A" },
    { id: 2, name: "Brain Smith", age: 17, class: "11B" },
    { id: 3, name: "Maxwell James", age: 18, class: "12C" },
    { id: 4, name: "Richard Lemon", age: 19, class: "12D" },
    { id: 5, name: "Thomas Saxon", age: 20, class: "13E" },
    { id: 6, name: "Samuel Morse", age: 21, class: "14F" },
    { id: 7, name: "Henry Chris", age: 22, class: "15G" },
    { id: 8, name: "Godwin Joseph", age: 23, class: "16H" },
    { id: 9, name: "Isaac Thompson", age: 24, class: "17I" },
    { id: 10, name: "Emmanuel Ishamel", age: 25, class: "18J" }
  ]);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    age: "",
    class: ""
  });
  const [errors, setErrors] = useState({});

  // Filtered Students
  const filteredStudents = students.filter((student) =>
    student.id.toString().includes(search) ||
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.age.toString().includes(search) ||
    student.class.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = () => {
    setModalOpen(true);
    setSelectedStudent(null);
    setFormData({ id: "", name: "", age: "", class: "" });
    setErrors({});
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};
    const { id, name, age, class: studentClass } = formData;

    if (!id) newErrors.id = "ID is required";
    else if (isNaN(id)) newErrors.id = "ID must be a number";
    else if (!selectedStudent && students.some(s => s.id === parseInt(id)))
      newErrors.id = "ID already exists";

    if (!name) newErrors.name = "Name is required";

    if (!age) newErrors.age = "Age is required";
    else if (isNaN(age)) newErrors.age = "Age must be a number";
    else if (parseInt(age) <= 0) newErrors.age = "Age must be positive";

    if (!studentClass) newErrors.class = "Class is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (selectedStudent) {
      setStudents(students.map(s =>
        s.id === selectedStudent.id
          ? { ...formData, id: parseInt(formData.id), age: parseInt(formData.age) }
          : s
      ));
    } else {
      setStudents([
        ...students,
        { ...formData, id: parseInt(formData.id), age: parseInt(formData.age) }
      ]);
    }

    closeModal();
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setFormData(student);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this student record?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div>

      <button id="addBtn" onClick={openModal}>Add New Student</button>

      <div className="search-container">
        <input
          type="search"
          id="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {filteredStudents.length === 0 && (
          <div className="text-danger">No Student Found!</div>
        )}
      </div>

      {filteredStudents.length > 0 && (
        <table id="mytable" className="list">
          <thead>
            <tr className="bg-primary text-white fw-bold">
              <td>ID</td>
              <td>NAME</td>
              <td>AGE</td>
              <td>CLASS</td>
              <td>ACTIONS</td>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.class}</td>
                <td className="action-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modalOpen && (
        <div id="studentModal" className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>{selectedStudent ? "Edit Student" : "Add New Student"}</h2>

            <form onSubmit={handleSubmit} autoComplete="off">

              <div>
                <label>Id*</label>
                {errors.id && <label className="validation-error">{errors.id}</label>}
                <input type="text" name="id" value={formData.id} onChange={handleChange} />
              </div>

              <div>
                <label>Name*</label>
                {errors.name && <label className="validation-error">{errors.name}</label>}
                <input type="text" name="name" value={formData.name} onChange={handleChange} />
              </div>

              <div>
                <label>Age*</label>
                {errors.age && <label className="validation-error">{errors.age}</label>}
                <input type="text" name="age" value={formData.age} onChange={handleChange} />
              </div>

              <div>
                <label>Class*</label>
                {errors.class && <label className="validation-error">{errors.class}</label>}
                <input type="text" name="class" value={formData.class} onChange={handleChange} />
              </div>

              <div className="form-action-buttons">
                <input type="submit" value="Submit" />
                <button type="button" onClick={closeModal}>Cancel</button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}