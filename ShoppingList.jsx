import { useState } from "react";


const ShoppingList = () => {
    const [item, setItem] = useState("");
    const [items, setItems] = useState([]);

    function addItem() {
        const newItem = {
            id: Date.now(),
            name: item
        }
        if (item.trim() !== "") {
        setItems(previousItems => [...previousItems, newItem]);
    }
    setItem("");
    }
    
    function deleteItem(id) {
        setItems(previousItems=> previousItems.filter((item) => {
            return item.id !== id
    }))
    }
  return (
    <div>
        <label htmlFor="item">Enter an item:</label>
      <input value={item} onChange={(event)=> {
        setItem(event.target.value)
      }} id="item" type="text" />
      <button onClick={addItem}>Add item</button>
      <div>{
        items.map((item) => (
            <div key={item.id}>
            <p>
                The items are {item.name}
            </p>
           
            <button onClick={() => {deleteItem(item.id)}}>Delete an Item</button>
            </div>
  ))}
      </div>
    </div>
  )
}

export default ShoppingList
