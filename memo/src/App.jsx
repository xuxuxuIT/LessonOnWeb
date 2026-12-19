import { useState, useMemo } from "react";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  const handleSubmit = () => {
    setProducts([
      ...products,
      {
        name,
        price: +price,
      },
    ]);
  };

  // Sử dụng useMemo
  const total = useMemo(() => {
    console.log("Tinh toan lai ...");

    return products.reduce((result, prod) => {
      return result + prod.price;
    }, 0);
  }, [products]);

  return (
    <div style={{ padding: "10px 32px" }}>
      <input
        value={name}
        placeholder="Enter name..."
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        value={price}
        placeholder="Enter price..."
        onChange={(e) => setPrice(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Add</button>
      <br />
      Total: {total}
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name}-{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
