import { useState } from 'react'
import './App.css'   
import Header from '../header/Header'
import SearchBar from '../Search/SearchBar'

function App() {
 const [selectedMealId, setSelectedMealId] = useState(null)

  return (
    <>                         //React fragmentas, leidzia grazinti kelis elementus be papildomo
      <Header/>
      <main>                  //pagrindine aplikacijos dalis
        {selectedMealId ? (             
          <MealDetails
            mealId={selectedMealId}             //koki patiekala rodyti 
            onBack={() => setSelectedMealId(null)}          //funkcija grazina i paieska
          />
        ) : (
          <SearchBar onSelectMeal={setSelectedMealId}/>
        )}
      </main>
    </>
  )
}

export default App



//"useState"-valdo pasirinkima