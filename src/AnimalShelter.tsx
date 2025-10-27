export interface AnimalType {
    id: number;
    name: string;
    type: string;
    age: string;
}

interface AnimalShelterProps {
    animals: AnimalType[];
    currentAnimal: AnimalType;
    setCurrentAnimal: React.Dispatch<React.SetStateAction<AnimalType>>;

}

export function AnimalShelter({ animals, currentAnimal, setCurrentAnimal }: AnimalShelterProps) {

    return (
        <div>
            <h1>Serah's Animals</h1>
            <p>Check our newest cute bundle of joy.</p>
            {animals.map((animal) =>
                <AnimalCard isSelected={currentAnimal.id === animal.id} key={animal.id} animal={animal} />)
            }
        </div>)
}

interface AnimalCardProps {
    animal: AnimalType;
    isSelected: boolean;
}
function AnimalCard({ animal, isSelected }: AnimalCardProps) {
    return (
        <div style={{ backgroundColor: isSelected ? "green" : "grey", width: 300 }}>
            <h3>{animal.name}</h3>
            <p>{animal.type}</p>
            <p>{animal.age}</p>
        </div>
    )
}