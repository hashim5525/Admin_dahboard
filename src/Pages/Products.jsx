import { useState } from "react";

import productsData from "../data/products";
function Products() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const [editId, setEditId] = useState(null);

  // Delete Product
  function deleteProduct(id) {
    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    setProducts(updatedProducts);
  }

  // Add Product
  function addProduct(e) {
    e.preventDefault();

    const newProduct = {
      id: products.length + 1,
      name,
      price,
      category,
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");
    setCategory("");
  }

  // Edit Product
  function editProduct(product) {
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);

    setEditId(product.id);
  }

  // Update Product
  function updateProduct(e) {
    e.preventDefault();

    const updatedProducts = products.map((product) => {
      if (product.id === editId) {
        return {
          ...product,
          name,
          price,
          category,
        };
      }

      return product;
    });

    setProducts(updatedProducts);

    setEditId(null);
    setName("");
    setPrice("");
    setCategory("");
  }

  return (
    <div>
      <h1>Products</h1>

      {/* Add / Update Form */}

      <form onSubmit={editId ? updateProduct : addProduct}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Search */}

      <input
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Products Table */}

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products
            .filter((product) =>
              product.name
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>Rs. {product.price}</td>
                <td>{product.category}</td>

                <td>
                  <button
                    onClick={() => editProduct(product)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;