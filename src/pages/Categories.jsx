import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const categoriesList = [
  "Action",
  "Comedy",
  "Drama",
  "Music",
  "Sports",
  "Thriller",
  "Fantasy",
  "Romance",
];

function Categories() {
  const navigate = useNavigate();

  const setCategories = useStore(
    (state) => state.setCategories
  );

  const [selected, setSelected] = useState([]);

  const toggleCategory = (category) => {
    if (selected.includes(category)) {
      setSelected(
        selected.filter((item) => item !== category)
      );
    } else {
      setSelected([...selected, category]);
    }
  };

  const continueHandler = () => {
    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <>
      <h1>Select Categories</h1>

      {categoriesList.map((category) => (
        <button
          key={category}
          onClick={() =>
            toggleCategory(category)
          }
        >
          {category}
        </button>
      ))}

      <button
        disabled={selected.length < 3}
        onClick={continueHandler}
      >
        Continue
      </button>
    </>
  );
}

export default Categories;