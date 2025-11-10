import React, { useState } from "react";

const PlantView = () => {
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const plants = [
    {
      id: 1,
      name: "Rose",
      quantity: 25,
      price: "Rs.150",
      image: "🌹"
    },
    {
      id: 2,
      name: "Cactus",
      quantity: 15,
      price: "Rs.100",
      image: "🌵"
    },
    {
      id: 3,
      name: "Sunflower",
      quantity: 20,
      price: "Rs.80",
      image: "🌻"
    },
    {
      id: 4,
      name: "Tulip",
      quantity: 30,
      price: "Rs.120",
      image: "🌷"
    }
  ];

  const handleCardClick = (plant) => {
    setSelectedPlant(plant);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedPlant(null);
  };

  const styles = {
    container: {
      padding: "20px",
      backgroundColor: "#f5f5f5",
      minHeight: "100vh"
    },
    title: {
      textAlign: "center",
      color: "#2e7d32",
      marginBottom: "30px"
    },
    cardsContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      maxWidth: "1200px",
      margin: "0 auto"
    },
    card: {
      backgroundColor: "white",
      borderRadius: "10px",
      padding: "20px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "transform 0.3s ease",
      textAlign: "center"
    },
    cardHover: {
      transform: "translateY(-5px)"
    },
    plantImage: {
      fontSize: "60px",
      marginBottom: "15px"
    },
    plantName: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#2e7d32",
      marginBottom: "10px"
    },
    plantDetails: {
      fontSize: "16px",
      color: "#666",
      marginBottom: "5px"
    },
    price: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#28a745"
    },
    modal: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    },
    form: {
      backgroundColor: "white",
      padding: "30px",
      borderRadius: "10px",
      width: "400px",
      maxWidth: "90%"
    },
    formTitle: {
      textAlign: "center",
      color: "#2e7d32",
      marginBottom: "20px"
    },
    formGroup: {
      marginBottom: "15px"
    },
    label: {
      display: "block",
      marginBottom: "5px",
      fontWeight: "bold"
    },
    input: {
      width: "100%",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      fontSize: "16px"
    },
    buttonGroup: {
      display: "flex",
      gap: "10px",
      justifyContent: "center",
      marginTop: "20px"
    },
    button: {
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "16px"
    },
    submitBtn: {
      backgroundColor: "#28a745",
      color: "white"
    },
    cancelBtn: {
      backgroundColor: "#dc3545",
      color: "white"
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Plant Collection</h1>
      
      <div style={styles.cardsContainer}>
        {plants.map((plant) => (
          <div
            key={plant.id}
            style={styles.card}
            onClick={() => handleCardClick(plant)}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            <div style={styles.plantImage}>{plant.image}</div>
            <div style={styles.plantName}>{plant.name}</div>
            <div style={styles.plantDetails}>Quantity: {plant.quantity}</div>
            <div style={styles.price}>{plant.price}</div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={styles.modal}>
          <div style={styles.form}>
            <h2 style={styles.formTitle}>Order {selectedPlant?.name}</h2>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Plant Name:</label>
              <input 
                style={styles.input}
                type="text" 
                value={selectedPlant?.name || ''} 
                readOnly 
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Available Quantity:</label>
              <input 
                style={styles.input}
                type="text" 
                value={selectedPlant?.quantity || ''} 
                readOnly 
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Price:</label>
              <input 
                style={styles.input}
                type="text" 
                value={selectedPlant?.price || ''} 
                readOnly 
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Order Quantity:</label>
              <input 
                style={styles.input}
                type="number" 
                placeholder="Enter quantity to order"
                min="1"
                max={selectedPlant?.quantity}
              />
            </div>
            
            <div style={styles.buttonGroup}>
              <button 
                style={{...styles.button, ...styles.submitBtn}}
                onClick={() => alert('Order placed!')}
              >
                Place Order
              </button>
              <button 
                style={{...styles.button, ...styles.cancelBtn}}
                onClick={closeForm}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantView;