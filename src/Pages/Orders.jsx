import { useState } from "react";
import ordersData from "../data/orders";

function Orders() {
  const [orders, setOrders] = useState(ordersData);
  const [search, setSearch] = useState("");

  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("");

  const [editId, setEditId] = useState(null);

  // Delete Order
  function deleteOrder(id) {
    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
  }

  // Add Order
  function addOrder(e) {
    e.preventDefault();

    const newOrder = {
      id: orders.length + 1,
      customer,
      product,
      amount,
      status,
    };

    setOrders([...orders, newOrder]);

    setCustomer("");
    setProduct("");
    setAmount("");
    setStatus("");
  }

  // Edit Order
  function editOrder(order) {
    setCustomer(order.customer);
    setProduct(order.product);
    setAmount(order.amount);
    setStatus(order.status);

    setEditId(order.id);
  }

  // Update Order
  function updateOrder(e) {
    e.preventDefault();

    const updatedOrders = orders.map((order) => {
      if (order.id === editId) {
        return {
          ...order,
          customer,
          product,
          amount,
          status,
        };
      }

      return order;
    });

    setOrders(updatedOrders);

    setEditId(null);
    setCustomer("");
    setProduct("");
    setAmount("");
    setStatus("");
  }

  return (
    <div>
      <h1>Orders</h1>

      <form onSubmit={editId ? updateOrder : addOrder}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />

        <input
          type="text"
          placeholder="Product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Order" : "Add Order"}
        </button>
      </form>

      <input
        type="text"
        placeholder="Search Customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {orders
            .filter((order) =>
              order.customer
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>Rs. {order.amount}</td>
               <td>
  <span
    className={
      order.status === "Completed"
        ? "status completed"
        : order.status === "Pending"
        ? "status pending"
        : "status cancelled"
    }
  >
    {order.status}
  </span>
</td>
                <td>
                  <button onClick={() => editOrder(order)}>
                    Edit
                  </button>

                  <button onClick={() => deleteOrder(order.id)}>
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

export default Orders;