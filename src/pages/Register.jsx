import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

function Register() {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errorObj = {};

    if (!formData.name) {
      errorObj.name = "Name required";
    }

    if (!formData.username) {
      errorObj.username = "Username required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errorObj.email = "Invalid email";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      errorObj.mobile = "Enter 10 digit mobile";
    }

    setErrors(errorObj);

    return Object.keys(errorObj).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
      />

      <p>{errors.name}</p>

      <input
        placeholder="Username"
        onChange={(e) =>
          setFormData({
            ...formData,
            username: e.target.value,
          })
        }
      />

      <p>{errors.username}</p>

      <input
        placeholder="Email"
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
      />

      <p>{errors.email}</p>

      <input
        placeholder="Mobile"
        onChange={(e) =>
          setFormData({ ...formData, mobile: e.target.value })
        }
      />

      <p>{errors.mobile}</p>

      <button type="submit">
        Register
      </button>
    </form>
  );
}

export default Register;