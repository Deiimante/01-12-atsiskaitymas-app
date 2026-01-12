import './MealCard.css';

const MealCard = ({ meal }) => {    //komponentui paduodame objekta 'meal' kaip prop 

  return (
<article>
<h3>{meal.strMeal}</h3>
<img

        src={meal.strMealThumb}  //nuotrauka

        alt={meal.strMeal}  //alternatyvusa tekstas jei ntrk nepavyktu ikelti 

        width="200"

      />
<p>

        {meal.strCategory} – {meal.strArea}
</p>
</article>

  );

};

export default MealCard;
 