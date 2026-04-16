import { useState } from 'react'
import './App.css'
import Header from './components/Header';
import PetButtons from './components/PetButtons';
import PetPreview from './components/PetPreview';

function App() {

  const [pet, setPet] = useState("");

  return(
    <div className='app'>
    {console.log(pet)}
    <Header pet={ pet }/>
    <PetButtons setPet={setPet} pet={pet}/>
    <PetPreview pet={ pet }/>
    </div>
  )
}

export default App
