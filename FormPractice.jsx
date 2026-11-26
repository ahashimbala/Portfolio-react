import { useState } from 'react';

const FormPractice = () => {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
  event.preventDefault();
  if (name.trim() === "") {
    setError("Name is required.");
  } else {
    setError("")
    console.log(`Hello, ${name}`)
  }
};
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input id='name' value={name} onChange={(event) => {
            setError("")
            setName(event.target.value)
        }} type="text" />
       {error !== "" && <p>{error}</p>}
        <p>{name}</p>
        <button type='submit'>Submit</button>
    </form>
  )
}

export default FormPractice
