const NameInput = ({name, setName}) => {
  return (
    <div>
      <input value={name} onChange={(event) => {
        setName(event.target.value)
      }} type="text" id='name' />
      <label htmlFor="name"></label>
    </div>
  )
}

export default NameInput
