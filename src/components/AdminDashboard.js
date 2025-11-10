import React from "react";

const AdminDashboard = () => {
  // ✅ Dummy orders
  const orders = [
    {
      id: "#001",
      customer: "John Doe",
      plantName: "Rose",
      quantity: 5,
      totalPrice: "Rs.750.0",
      status: "Shipped",
    },
    {
      id: "#002",
      customer: "Jane Smith",
      plantName: "Cactus",
      quantity: 2,
      totalPrice: "Rs.200.0",
      status: "Pending",
    },
    {
      id: "#003",
      customer: "Michael Johnson",
      plantName: "Sunflower",
      quantity: 3,
      totalPrice: "Rs.240.0",
      status: "Cancelled",
    },
  ];

  // ✅ Class for status
  const getStatusStyle = (status) => {
    switch (status) {
      case "Shipped":
        return { backgroundColor: "#28a745" };
      case "Pending":
        return { backgroundColor: "#ff9800" };
      case "Cancelled":
        return { backgroundColor: "#dc3545" };
      default:
        return {};
    }
  };

  // ✅ Inline Styles
  const styles = {
    container: {
      width: "90%",
      margin: "20px auto",
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    title: {
      textAlign: "center",
      backgroundColor: "#28a745",
      color: "#fff",
      padding: "15px",
      borderRadius: "10px 10px 0 0",
    },
    subtitle: {
      marginTop: "20px",
      fontSize: "20px",
      color: "#333",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "15px",
    },
    th: {
      padding: "12px",
      textAlign: "center",
      backgroundColor: "#2e7d32",
      color: "white",
    },
    td: {
      padding: "12px",
      textAlign: "center",
      borderBottom: "1px solid #ddd",
    },
    badge: {
      padding: "5px 12px",
      borderRadius: "5px",
      fontWeight: "bold",
      fontSize: "12px",
      color: "white",
      display: "inline-block",
    },
    btn: {
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      padding: "6px 12px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard - View Orders</h1>
      <h2 style={styles.subtitle}>Customer Orders</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Order ID</th>
            <th style={styles.th}>Customer</th>
            <th style={styles.th}>Plant Name</th>
            <th style={styles.th}>Quantity</th>
            <th style={styles.th}>Total Price</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td style={styles.td}>{order.id}</td>
              <td style={styles.td}>{order.customer}</td>
              <td style={styles.td}>{order.plantName}</td>
              <td style={styles.td}>{order.quantity}</td>
              <td style={styles.td}>{order.totalPrice}</td>
              <td style={styles.td}>
                <span
                  style={{ ...styles.badge, ...getStatusStyle(order.status) }}
                >
                  {order.status}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={styles.btn}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "#218838")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "#28a745")
                  }
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
