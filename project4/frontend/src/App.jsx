import { useEffect, useState } from "react";

function App() {

    const [dogs, setDogs] = useState([]);
    const [name, setName] = useState("");
    const [breed, setBreed] = useState("");

    function getDogs() {
        fetch("http://localhost:3000/pets")
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                setDogs(data);
            });
    }

    function addDog() {
        const newDog = {
            name: name,
            breed: breed
        };

        fetch("http://localhost:3000/pets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newDog)
        })
            .then(function (response) {
                return response.json();
            })
            .then(function () {
                setName("");
                setBreed("");
                getDogs();
            });
    }

    useEffect(function () {
        getDogs();
    }, []);

    return (
        <div>
            <h1>Dog List</h1>

            {dogs.map(function (dog) {
                return (
                    <p key={dog.id}>
                        {dog.id}. {dog.name} - {dog.breed}
                    </p>
                );
            })}

            <h2>Add Dog</h2>

            <input
                type="text"
                placeholder="Dog name"
                value={name}
                onChange={function (event) {
                    setName(event.target.value);
                }}
            />

            <input
                type="text"
                placeholder="Dog breed"
                value={breed}
                onChange={function (event) {
                    setBreed(event.target.value);
                }}
            />

            <button onClick={addDog}>Add Dog</button>
        </div>
    );
}

export default App;