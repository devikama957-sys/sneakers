import { useState } from "react";
import axios from "axios";

function AddSneaker({ fetchSneakers }) {
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState('')
  const [size, setSize] = useState('') 
  const [image, setImage] = useState('')
  const [description, setDescription] = useState('')

  const addSneaker = async () => {
    try {
      await axios.post("http://localhost:5000/api/sneakers", {
        name, 
        brand, 
        price: Number(price), 
        size: Number(size),
        image, 
        description
      });
      setName(""); 
      setBrand(""); 
      setPrice(""); 
      setSize("");
      setImage(""); 
      setDescription("");
      fetchSneakers();
      alert('Sneaker Added!')
    } catch (err) {
      console.log(err)
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add Sneaker</h2>
      <input type="text" placeholder="Sneaker Name" value={name} onChange={(e) => setName(e.target.value)} /><br/><br/>
      <input type="text" placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} /><br/><br/>
      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} /><br/><br/>
      <input type="number" placeholder="Size" value={size} onChange={(e) => setSize(e.target.value)} /><br/><br/>
      <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} /><br/><br/>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows="3" /><br/><br/>
      <button onClick={addSneaker}>Add Sneaker</button>
    </div>
  )
}

export default AddSneaker