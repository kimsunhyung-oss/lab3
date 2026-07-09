const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

function getPets()
{
    const data = fs.readFileSync("pets.json");
    return JSON.parse(data);
}

function savePets(pets)
{
    fs.writeFileSync("pets.json", JSON.stringify(pets, null, 4));
}

app.get("/pets", function (request, response)
{
    response.json(getPets());
});

app.get("/pets/:id", function (request, response)
{
    const pets = getPets();

    const pet = pets.find(function (pet)
    {
        return pet.id == request.params.id;
    });

    response.json(pet);
});

app.post("/pets", function (request, response)
{
    const pets = getPets();

    const newPet =
    {
        id: pets.length + 1,
        name: request.body.name,
        breed: request.body.breed
    };

    pets.push(newPet);

    savePets(pets);

    response.json(newPet);
});

app.put("/pets/:id", function (request, response)
{
    const pets = getPets();

    const pet = pets.find(function (pet)
    {
        return pet.id == request.params.id;
    });

    pet.name = request.body.name;
    pet.breed = request.body.breed;

    savePets(pets);

    response.json(pet);
});

app.delete("/pets/:id", function (request, response)
{
    let pets = getPets();

    pets = pets.filter(function (pet)
    {
        return pet.id != request.params.id;
    });

    savePets(pets);

    response.json(pets);
});

app.listen(3000, function ()
{
    console.log("Server is running on port 3000");
});