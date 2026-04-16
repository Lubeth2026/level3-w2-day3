export default function PetPreview({ pet }){

    let description = ""
    if(pet === "Cat"){
        description = "Cats are calm and curious"
    } else if(pet === "Bunny"){
        description = "Bunnies are fluffy and quiet"
    } else if(pet === "Dog"){
        description = " Dogs bark and playful"
    } else if(pet === "Bird"){
        description = "Birds are loyal and sing"
    }
    return(
        <>
        <div className="card">
            <h2>Preview</h2>
            <p>You Picked: {pet}</p>
            <img src="https://placehold.co/200" alt={pet} />
            <p>{description}</p>
        </div>
        </>
    )
}