import { useState } from "react";
import { searchMealByName } from "../../api/mealsApi";
import  MealList from "../Meals/MealList";
import './SearchBar.css';


const SearchBar = ({ onSelectMeal }) => {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await searchMealByName(query);
    setMeals(result);
  };

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label htmlFor="search">Search meal</label>
        <br />
        <input
          id="search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <MealList meals={meals} onSelectMeal={onSelectMeal} />
    </section>
  );
};

export default SearchBar;
