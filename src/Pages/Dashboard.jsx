import StatCard from "../components/StatCard";
import usersData from "../data/users";
import productsData from "../data/products";
import ordersData from "../data/orders";

function Dashboard() {
  // Total Revenue Calculate
  const revenue = ordersData.reduce(
    (total, order) => total + Number(order.amount),
    0
  );

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="card-container">
        <StatCard title="Users" value={usersData.length} />

        <StatCard title="Products" value={productsData.length} />

        <StatCard title="Orders" value={ordersData.length} />

        <StatCard title="Revenue" value={`Rs. ${revenue}`} />
      </div>
    </div>
  );
}

export default Dashboard;