import { useState, useEffect } from "react";
import './MealDetails.css'; 

const MealDetails = ({ mealId, onBack }) => {  //'ONBACK'--leidzia grizti i pradine busena
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {  //feachMeal--asinchronine funkcija
      try {
        setLoading(true);
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);// sukuriama API uzklausa pagal mealId
        const data = await response.json();
        if (data.meals) {
          setMeal(data.meals[0]);  //'data.meals[0]'--jei rastas patiekalas irasome i meals
        } else {
          setMeal(null);
        }
      } catch (err) {  //jei klaida rasome error
        setError("Something went wrong");
      } finally {
        setLoading(false);   // nustatome loadink i false
      }
    };
    fetchMeal();
  }, [mealId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!meal) return <p>No meal found</p>;

  return (
    <section className="meal-details">
      <button className="back-btn" onClick={onBack}>Back</button>    //grizimo mygtumas 
      <h2 className="meal-title">{meal.strMeal}</h2>
      <img className="meal-img" src={meal.strMealThumb} alt={meal.strMeal} />
      <p className="meal-instructions">{meal.strInstructions}</p>
      <ul className="meal-ingredients">
        {Array.from({ length: 20 }).map((_, i) => {   
          const ingredient = meal[`strIngredient${i + 1}`]; 
          const measure = meal[`strMeasure${i + 1}`];
          return ingredient ? <li key={i}>{ingredient} - {measure}</li> : null;
          //jei ingredientas tuscias rodome--null--
          //jei ingredientas tra rodomo --<li>-- su ingredientu ir kiekiu
          //'key={i}--unikalus raktas
        })}
      </ul>
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <p><strong>Area:</strong> {meal.strArea}</p>
      <p><strong>Tags:</strong> {meal.strTags}</p>
    </section>
  );
};

export default MealDetails;

// '{Array.from({ length: 20 })'-- sukuria masyva su 20 elementu
//'map'--eina per kiekvieną masyvo elementą.

//'_'-- ignoruoja faktine reikšme (naudojame tik indeksą i).

//'i'-– indeksas nuo 0 iki 19.