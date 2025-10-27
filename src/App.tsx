
import { useState } from 'react'
import { type AnimalType, AnimalShelter } from './AnimalShelter'
import './App.css'



function App() {

  const animals: AnimalType[] = [
    {
      id: 1,
      name: "Nayla",
      type: "cat",
      age: "4 months",
    },
    {
      id: 2,
      name: "Tony",
      type: "dog",
      age: "18 months"
    }
  ]

  const [currentAnimal, setCurrentAnimal] = useState<AnimalType>(animals[1])

  return (
    <>
      <AnimalShelter currentAnimal={currentAnimal} setCurrentAnimal={setCurrentAnimal} animals={animals} />
    </>
  )
}

export default App
