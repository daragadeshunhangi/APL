import React, { useState } from "react";
import "../ViewPlant.css";

const plants = [
  {
    name: "Rose",
    image: "https://nurserylive.com/cdn/shop/products/nurserylive-plants-rose-red-plant-16969265807500_600x600.jpg?v=1674656824",
    description: "Beautiful red rose with a sweet fragrance.",
    price: "Rs.300",
    category: "Flowering",
    care: "Water daily, needs sunlight 6-8 hours",
  },
  {
    name: "Tulip",
    image: "https://m.media-amazon.com/images/I/71sQOlkixLL.jpg",
    description: "Colorful and vibrant tulips that bloom in the spring, adding color to any garden.",
    price: "Rs.200",
    category: "Flowering",
    care: "Water when soil is dry, cool temperature",
  },
  {
    name: "Sunflower",
    image: "https://www.littleyellowwheelbarrow.com/wp-content/uploads/2023/11/sunflower-in-pots-2-1024x683.jpg",
    description: "Bright and cheerful sunflowers that bring positivity and warmth to any space.",
    price: "Rs.180",
    category: "Flowering",
    care: "Water daily, full sun, support tall stems",
  },
  {
    name: "Hibiscus",
    image: "https://images.thdstatic.com/productImages/ba6406fa-5742-44f4-b739-fa68fa4741aa/svn/bell-nursery-shrubs-hedges-1000039410-64_1000.jpg",
    description: "Hibiscus is a large genus of plants in the mallow family.",
    price: "Rs.150",
    category: "Flowering",
    care: "Water regularly, warm climate, prune regularly",
  },
  {
    name: "Mogra",
    image: "https://5.imimg.com/data5/SELLER/Default/2023/3/TA/OL/TY/85491956/white-flower-plant-500x500.jpg",
    description: "Mogra is a fragrant white flower native to south.",
    price: "Rs.400",
    category: "Flowering",
    care: "Water regularly, partial shade, fragrant blooms",
  },
  {
    name: "Lotus",
    image: "https://mollyshomeguide.com/wp-content/uploads/2024/08/9_Tactics_To_Grow_Lotus_Plant_At_Home_334b6183-925b-427b-a381-6e5cd1381a22.jpg",
    description: "Lotus known for its beauty and deep symbolic meaning in Hinduism and Buddhism",
    price: "Rs.300",
    category: "Flowering",
    care: "Water plant, full sun, muddy soil",
  },
  {
    name: "Dahlia",
    image: "https://gardeningstepbystep.com/wp-content/uploads/2024/04/pin-dahlia-in-pot.webp",
    description: "Colorful dahlia flowers in various shapes and sizes.",
    price: "Rs.290",
    category: "Flowering",
    care: "Water regularly, full sun, well-drained soil",
  },
  {
    name: "Chrysanthemum",
    image: "https://5.imimg.com/data5/ECOM/Default/2023/8/336326110/LF/WP/DI/133331885/img-20230813-125509-500x500.jpg",
    description: "It is a colorful, herbaceous perennial flowering plant.",
    price: "Rs.299",
    category: "Flowering",
    care: "Water regularly, partial sun, pinch buds",
  },
  {
    name: "Marigold",
    image: "https://gardenerspath.com/wp-content/uploads/2022/04/Marigold-Flowers-Growing-in-Nursery-Pots-1024x683.jpg",
    description: "Bright orange and yellow flowers perfect for gardens.",
    price: "Rs.200",
    category: "Flowering",
    care: "Water daily, full sunlight, deadhead regularly",
  },
  {
    name: "Lavender",
    image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400",
    description: "Fragrant purple flowers with calming properties.",
    price: "Rs.380",
    category: "Flowering",
    care: "Water sparingly, full sun, well-drained soil",
  },
  {
    name: "Jasmine",
    image: "https://www.eathappyproject.com/wp-content/uploads/2021/10/Dwarf-Jasmine.jpg",
    description: "Fragrant white flowering vine.",
    price: "Rs.360",
    category: "Flowering",
    care: "Water regularly, full to partial sun, support for climbing",
  },
  {
    name: "Geranium",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
    description: "Colorful flowering plant for pots.",
    price: "Rs.240",
    category: "Flowering",
    care: "Water regularly, full sun, deadhead flowers",
  },
  {
    name: "Petunia",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
    description: "Vibrant trumpet-shaped flowers.",
    price: "Rs.210",
    category: "Flowering",
    care: "Water regularly, full sun, fertilize monthly",
  },
  {
    name: "Pansy",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
    description: "Cheerful face-like flowers in many colors.",
    price: "Rs.170",
    category: "Flowering",
    care: "Water regularly, cool weather, partial shade",
  },
  {
    name: "Orchid",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    description: "Elegant exotic flowering plant.",
    price: "Rs.580",
    category: "Flowering",
    care: "Water weekly with ice cubes, bright indirect light",
  },
  {
    name: "Carnation",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    description: "Ruffled petals in pink, red, and white colors.",
    price: "Rs.220",
    category: "Flowering",
    care: "Water regularly, cool temperature, good drainage",
  },
  {
    name: "Lily",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400",
    description: "Elegant trumpet-shaped flowers in various colors.",
    price: "Rs.340",
    category: "Flowering",
    care: "Water when dry, bright indirect light, good drainage",
  },
  
];

export default function PlantCatalog() {
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [showWishlist, setShowWishlist] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    quantity: 1
  });

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToWishlist = (plant) => {
    if (!wishlist.find(item => item.name === plant.name)) {
      setWishlist([...wishlist, plant]);
      addNotification(`${plant.name} added to wishlist!`);
    }
  };

  const removeFromWishlist = (plantName) => {
    setWishlist(wishlist.filter(item => item.name !== plantName));
  };

  const addNotification = (message) => {
    const newNotification = { id: Date.now(), message, time: new Date().toLocaleTimeString() };
    setNotifications([newNotification, ...notifications]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);
  };

  const addToCart = (plant) => {
    const existingItem = cart.find(item => item.name === plant.name);
    if (existingItem) {
      setCart(cart.map(item => 
        item.name === plant.name 
          ? {...item, quantity: item.quantity + 1}
          : item
      ));
    } else {
      setCart([...cart, {...plant, quantity: 1}]);
    }
    alert(`${plant.name} added to cart!`);
  };

  const removeFromCart = (plantName) => {
    setCart(cart.filter(item => item.name !== plantName));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => 
      total + (parseInt(item.price.replace('Rs.', '')) * item.quantity), 0
    );
  };

  return (
    <div className="page-container">
      <header className="navbar">
        <h1 className="logo">ARDENGUARD</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/">About Us</a>
          <a href="/">Login</a>
          <button onClick={() => setShowWishlist(true)} style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer', margin: '0 5px'}}>❤️ ({wishlist.length})</button>
          <button onClick={() => setShowCart(true)} style={{backgroundColor: '#28a745', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer', margin: '0 5px'}}>Cart ({cart.length})</button>
          <button onClick={() => setShowNotifications(true)} style={{backgroundColor: '#ff9800', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer', margin: '0 5px'}}>🔔 ({notifications.length})</button>
        </nav>
      </header>

      <div style={{textAlign: 'center', margin: '20px'}}>
        <input type="text" placeholder="Search plants..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px', margin: '0 10px'}} />
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px'}}>
          <option value="All">All Categories</option>
          <option value="Flowering">Flowering</option>
        </select>
      </div>

      <div className="plant-grid">
        {filteredPlants.map((plant, index) => (
          <div 
            key={index} 
            className="card"
            onClick={() => {
              setSelectedPlant(plant);
              setShowModal(true);
            }}
            style={{cursor: 'pointer'}}
          >
            <img src={plant.image} alt={plant.name} />
            <h2>{plant.name}</h2>
            <p>{plant.description}</p>
            <span className="price">{plant.price}</span>
          </div>
        ))}
      </div>

      {showModal && selectedPlant && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '400px',
            textAlign: 'center'
          }}>
            <h3>Plant Details</h3>
            <img src={selectedPlant.image} alt={selectedPlant.name} style={{width: '200px', height: '150px', objectFit: 'cover', borderRadius: '5px'}} />
            <p><strong>Plant Name:</strong> {selectedPlant.name}</p>
            <p><strong>Description:</strong> {selectedPlant.description}</p>
            <p><strong>Price:</strong> {selectedPlant.price}</p>
            <p><strong>Category:</strong> {selectedPlant.category}</p>
            <p><strong>Care Instructions:</strong> {selectedPlant.care}</p>
            <div style={{display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px'}}>
              <button onClick={() => {addToWishlist(selectedPlant); setShowModal(false);}} style={{backgroundColor: '#e91e63', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer'}}>❤️</button>
              <button onClick={() => {addToCart(selectedPlant); setShowModal(false);}} style={{backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer'}}>Add to Cart</button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setShowPurchaseForm(true);
                }}
                style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Buy Now
              </button>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showPurchaseForm && selectedPlant && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '450px',
            textAlign: 'center'
          }}>
            <h3>Purchase {selectedPlant.name}</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              alert(`Order placed for ${customerData.quantity} ${selectedPlant.name}(s)!`);
              setShowPurchaseForm(false);
              setCustomerData({name: '', email: '', phone: '', address: '', quantity: 1});
            }}>
              <input
                type="text"
                placeholder="Your Name"
                value={customerData.name}
                onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                required
                style={{width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc'}}
              />
              <input
                type="email"
                placeholder="Email"
                value={customerData.email}
                onChange={(e) => setCustomerData({...customerData, email: e.target.value})}
                required
                style={{width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc'}}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={customerData.phone}
                onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                required
                style={{width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc'}}
              />
              <textarea
                placeholder="Address"
                value={customerData.address}
                onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                required
                style={{width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc', height: '60px'}}
              />
              <input
                type="number"
                placeholder="Quantity"
                value={customerData.quantity}
                onChange={(e) => setCustomerData({...customerData, quantity: e.target.value})}
                min="1"
                required
                style={{width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ccc'}}
              />
              <p><strong>Total: Rs.{parseInt(selectedPlant.price.replace('Rs.', '')) * customerData.quantity}</strong></p>
              <div style={{display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px'}}>
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Place Order
                </button>
                <button
                  type="button"
                  onClick={() => setShowPurchaseForm(false)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showCart && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3>Shopping Cart</h3>
            {cart.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              <div>
                {cart.map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px',
                    borderBottom: '1px solid #eee'
                  }}>
                    <div>
                      <strong>{item.name}</strong>
                      <p>Quantity: {item.quantity} | Price: {item.price}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.name)}
                      style={{
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '3px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div style={{marginTop: '20px', textAlign: 'center'}}>
                  <h4>Total: Rs.{getTotalPrice()}</h4>
                </div>
              </div>
            )}
            <div style={{display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px'}}>
              {cart.length > 0 && (
                <button
                  onClick={() => {
                    alert('Proceeding to checkout!');
                    setShowCart(false);
                  }}
                  style={{
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Checkout
                </button>
              )}
              <button
                onClick={() => setShowCart(false)}
                style={{
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showWishlist && (
        <div style={{position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1000'}}>
          <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '500px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>❤️ Wishlist</h3>
            {wishlist.length === 0 ? <p>Your wishlist is empty</p> : wishlist.map((item, index) => (
              <div key={index} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee'}}>
                <div><strong>{item.name}</strong><p>{item.price}</p></div>
                <button onClick={() => removeFromWishlist(item.name)} style={{backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer'}}>Remove</button>
              </div>
            ))}
            <button onClick={() => setShowWishlist(false)} style={{backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', marginTop: '20px'}}>Close</button>
          </div>
        </div>
      )}

      {showNotifications && (
        <div style={{position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1000'}}>
          <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '400px', maxHeight: '80vh', overflowY: 'auto'}}>
            <h3>🔔 Notifications</h3>
            {notifications.length === 0 ? <p>No notifications</p> : notifications.map((notif, index) => (
              <div key={index} style={{padding: '10px', borderBottom: '1px solid #eee'}}>
                <p>{notif.message}</p>
                <small>{notif.time}</small>
              </div>
            ))}
            <button onClick={() => setShowNotifications(false)} style={{backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', marginTop: '20px'}}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}