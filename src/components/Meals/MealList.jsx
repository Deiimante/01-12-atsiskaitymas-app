import MealCard from './MealCard';
import './MealList.css';

const MealList = ({ meals, onSelectMeal }) => {     //onSelectMeal-kvieciame sita funkcija kaip zmogus pasirenka patiekala
  if (!meals) return null;                          // jei duomenu nera nieko ir nerodo
  if (meals.length === 0) return <p>No meals found</p>; // jei masyvas tuscias rodome ispejima 'no meals found'

  return (
    <section className="meal-list">
      {meals.map((meal) => (                  //einame per visus patiekalus
        <MealCard key={meal.idMeal} meal={meal} onSelectMeal={onSelectMeal} />
      ))}
    </section>
  );
};

export default MealList;


//'key= meal.idMeal'--raktas, kad React galetu atvaizduoti sarasa
//'meal={meal}'-- perduodam visą patiekalo objektą kaip prop
//'onSelectMeal={onSelectMeal}'-- perduodam funkcija kad MealCard galetu informuoti tevini komponenta apie pasikeitima