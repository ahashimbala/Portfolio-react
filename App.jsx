import { useState } from 'react';
import NameInput from './NameInput';
import Greeting from './Greeting';

const App = () => {
    const [name, setName] = useState("");
  return (
    <div>
      <NameInput name={name} setName={setName} />
      <Greeting name={name}/>
    </div>
  )
}

export default App
