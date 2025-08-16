import { useState, useEffect, Fragment } from "react";

export default function Crud() {
  const [data, setData] = useState([]);
  const [message, setMessage] = useState("");
  let [editId, setEditId] = useState(-1);
  let [editName, setEditName] = useState("");
  let [editAge, setEditAge] = useState("");
  let [editCity, setEditCity] = useState("");
  const [form, setForm] = useState({ name: "", age: "", city: "" });
  const apiUrl = "http://localhost:9999/api";

  function createUser() {
    console.log("data is ", data);
    fetch(apiUrl + "/create_user", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((newUser) => {
        setData((prev) => [...prev, newUser]);
        setForm({ name: "", age: "", city: "" });
      })
      .catch((err) => console.error("Error fetching data:", err));
  }

  //handleEdit
  function handleEdit(item) {
    setEditId(item._id);
    setEditName(item.name);
    setEditAge(item.age);
    setEditCity(item.city);
  }

  //updateData
  function handleUpdate(id) {
    fetch(apiUrl + "/update_user/" + id, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ name: editName, age: editAge, city: editCity }),
    })
      .then((res) => {
        if (res.ok) {
          const updatedItems = data.map((item) => {
            if (item._id == editId) {
              item.name = editName;
              item.age = editAge;
              item.city = editCity;
            }
            return item;
          });
          setData(updatedItems);
          setMessage("Updated Successfully");
          setTimeout(() => {
            setMessage("");
          }, 3000);
          setEditId(-1);
        }
      })
      .catch((err) => console.error("Error updating:", err));
  }

  //handleDelete
  function handleDelete(id) {
    fetch(apiUrl + "/delete_user/" + id, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
            setData((prev) => prev.filter((item) => item._id !== id))
          setMessage("Data Deleted ");
          setTimeout(() => {
            setMessage("");
          },3000);
        }
      })
      .catch((err) => console.error("error updating:", err));
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (editId !== -1) {
      // In edit mode → update edit fields
      if (name === "name") setEditName(value);
      if (name === "age") setEditAge(value);
      if (name === "city") setEditCity(value);
    } else {
      // In create mode → update form fields
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  useEffect(() => {
    fetch(apiUrl + "/read_user")
      .then((res) => res.json())
      .then((result) => {
        console.log("API Response:", result);
        if (Array.isArray(result)) {
          setData(result);
        } else if (Array.isArray(result.users)) {
          setData(result.users);
        } else {
          setData([]); // fallback
        }
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <Fragment>
      <div className="container text-center mt-4">
        <h1>React Crud</h1>
        <p> {message} </p>
        {/* Form Row */}
        <div className="row g-2">
          <div className="col-3">
            <input
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              placeholder="Name"
            />
          </div>
          <div className="col-2">
            <input
              className="form-control"
              name="age"
              value={form.age}
              onChange={handleChange}
              type="text"
              placeholder="Age"
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              name="city"
              value={form.city}
              onChange={handleChange}
              type="text"
              placeholder="City"
            />
          </div>
          <div className="col-4">
            <input
              className="btn btn-dark w-100"
              onClick={createUser}
              type="button"
              value="Submit"
            />
          </div>
        </div>

        {/* Data Row */}
        {data.map((item, index) => (
          <div className="row g-2 mt-3" key={index}>
            {editId == -1 || editId !== item._id ? (
              <>
                <div className="col-3">
                  <p className="mb-0">{item.name}</p>
                </div>
                <div className="col-2">
                  <p className="mb-0">{item.age}</p>
                </div>
                <div className="col-3">
                  <p className="mb-0">{item.city}</p>
                </div>
              </>
            ) : (
              <>
                <div className="col-3">
                  <input
                    className="form-control"
                    name="name"
                    value={editName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Name"
                  />{" "}
                </div>
                <div className="col-2">
                  <input
                    className="form-control"
                    name="age"
                    value={editAge}
                    onChange={handleChange}
                    type="text"
                    placeholder="Age"
                  />{" "}
                </div>
                <div className="col-3">
                  <input
                    className="form-control"
                    name="city"
                    value={editCity}
                    onChange={handleChange}
                    type="text"
                    placeholder="City"
                  />{" "}
                </div>
              </>
            )}

            <div className="col-4 d-flex gap-2">
              {editId == -1 || editId !== item._id ? (
                <button
                  className="btn btn-warning w-100"
                  onClick={() => {
                    handleEdit(item);
                  }}
                >
                  Edit
                </button>
              ) : (
                <button
                  className="btn btn-warning w-100"
                  onClick={() => handleUpdate(item._id)}
                >
                  Update
                </button>
              )}

              <button
                className="btn btn-danger w-100"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </Fragment>
  );
}
