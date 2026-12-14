import "./App.css";
import { useEffect, useState } from "react";
import Product from "./MyComponents/Product";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // Get all products
  async function getData() {
    try {
      const res = await fetch("http://localhost:5000/getAll");

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await res.json();
      setProducts(result);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  // Call API only once
  useEffect(() => {
    getData();
  }, []);

  // Add product
  async function addProduct() {
    if (name === "" || price === "" || quantity === "") {
      alert("Please fill all fields");
      return;
    }

    const obj = {
      name,
      price: Number(price),
      quantity: Number(quantity),
    };

    try {
      const res = await fetch("http://localhost:5000/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
      });

      const result = await res.json();
      console.log(result);

      setName("");
      setPrice("");
      setQuantity("");

      getData();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="App">
      <h2>Product Management</h2>

      <label>Name : </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <label>Price : </label>
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br />
      <br />

      <label>Quantity : </label>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addProduct}>Add Product</button>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <Product key={product.id} d={product} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;