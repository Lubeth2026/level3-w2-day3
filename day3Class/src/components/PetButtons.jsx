export default function PetButtons({setPet, pet}){

    return(
        <>
        <div className="card">
         <h2>Choose A Pet</h2>
         <button className={pet === "Dog" && "active"} onClick={() => setPet("Dog")}>Dog</button>
         <button className={pet === "Cat" && "active"} onClick={() => setPet("Cat")}>Cat</button>
         <button className={pet === "Bunny" && "active"} onClick={() => setPet("Bunny")}>Bunny</button>
         <button className={pet === "Bird" ? "active": ""} onClick={() => setPet("Bird")}>Bird</button>
        </div>
        </>
    )
}