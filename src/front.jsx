import React, { useState } from 'react';
import { ShoppingCart, Search, MapPin, Clock, Star, Trash2, Plus, Minus, ArrowLeft, User, CreditCard, Home } from 'lucide-react';

export default function FoodDeliveryApp() {
  const [currentPage, setCurrentPage] = useState('home'); // home, cart, checkout, success
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    address: '',
    phone: '',
    paymentMethod: 'card'
  });

  const restaurants = [
    {
      id: 1,
      name: "Pizza Palace",
      cuisine: "Italian",
      rating: 4.5,
      deliveryTime: "25-35 min",
      image: "🍕",
      items: [
        { id: 101, name: "Margherita Pizza", price: 12.99 },
        { id: 102, name: "Pepperoni Pizza", price: 14.99 },
        { id: 103, name: "Veggie Supreme", price: 13.99 }
      ]
    },
    {
      id: 2,
      name: "Burger House",
      cuisine: "American",
      rating: 4.3,
      deliveryTime: "20-30 min",
      image: "🍔",
      items: [
        { id: 201, name: "Classic Burger", price: 9.99 },
        { id: 202, name: "Cheese Burger", price: 10.99 },
        { id: 203, name: "Bacon Burger", price: 12.99 }
      ]
    },
    {
      id: 3,
      name: "Sushi Station",
      cuisine: "Japanese",
      rating: 4.7,
      deliveryTime: "30-40 min",
      image: "🍣",
      items: [
        { id: 301, name: "California Roll", price: 11.99 },
        { id: 302, name: "Salmon Sashimi", price: 15.99 },
        { id: 303, name: "Dragon Roll", price: 13.99 }
      ]
    },
    {
      id: 4,
      name: "Taco Fiesta",
      cuisine: "Mexican",
      rating: 4.4,
      deliveryTime: "20-30 min",
      image: "🌮",
      items: [
        { id: 401, name: "Beef Tacos", price: 8.99 },
        { id: 402, name: "Chicken Burrito", price: 10.99 },
        { id: 403, name: "Quesadilla", price: 9.99 }
      ]
    }
  ];

  const addToCart = (restaurant, item) => {
    const existingItem = cart.find(
      cartItem => cartItem.id === item.id && cartItem.restaurant === restaurant.name
    );

    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id && cartItem.restaurant === restaurant.name
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, restaurant: restaurant.name, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId, restaurant, delta) => {
    setCart(cart.map(item => {
      if (item.id === itemId && item.restaurant === restaurant) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (itemId, restaurant) => {
    setCart(cart.filter(item => !(item.id === itemId && item.restaurant === restaurant)));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const getDeliveryFee = () => {
    return cart.length > 0 ? 3.99 : 0;
  };

  const getFinalTotal = () => {
    return (parseFloat(getTotalPrice()) + getDeliveryFee()).toFixed(2);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (orderDetails.name && orderDetails.address && orderDetails.phone) {
      setCurrentPage('success');
      setTimeout(() => {
        setCart([]);
        setOrderDetails({ name: '', address: '', phone: '', paymentMethod: 'card' });
        setCurrentPage('home');
      }, 5000);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // HOME PAGE
  if (currentPage === 'home') {
    return (
      <div className="min-h-screen bg-gray-50 pb-24">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-orange-500">Foody</h1>
              <button
                onClick={() => setCurrentPage('cart')}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
              >
                <ShoppingCart size={20} />
                <span className="font-semibold">{cart.length}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin size={18} className="text-orange-500" />
              <span className="text-sm">Deliver to: <strong>123 Main Street</strong></span>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search restaurants or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Restaurants</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-6xl mb-2">{restaurant.image}</div>
                      <h3 className="text-2xl font-bold">{restaurant.name}</h3>
                      <p className="text-orange-100">{restaurant.cuisine}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 bg-white text-orange-500 px-2 py-1 rounded-full mb-2">
                        <Star size={16} fill="currentColor" />
                        <span className="font-semibold text-sm">{restaurant.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Clock size={14} />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Menu</h4>
                  <div className="space-y-2">
                    {restaurant.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-orange-500 font-semibold">${item.price}</p>
                        </div>
                        <button
                          onClick={() => addToCart(restaurant, item)}
                          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</p>
                  <p className="text-2xl font-bold text-gray-800">${getTotalPrice()}</p>
                </div>
                <button
                  onClick={() => setCurrentPage('cart')}
                  className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-lg"
                >
                  View Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // CART PAGE
  if (currentPage === 'cart') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage('home')}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className="text-2xl font-bold text-gray-800">Your Cart</h1>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Start Ordering
              </button>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${item.restaurant}-${index}`} className="flex items-center justify-between py-4 border-b last:border-b-0">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.restaurant}</p>
                      <p className="text-orange-500 font-semibold">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.restaurant, -1)}
                          className="p-2 hover:bg-gray-200 rounded-lg"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-3 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.restaurant, 1)}
                          className="p-2 hover:bg-gray-200 rounded-lg"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.restaurant)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>${getDeliveryFee().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
                    <span>Total</span>
                    <span>${getFinalTotal()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCurrentPage('checkout')}
                className="w-full bg-orange-500 text-white py-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-lg"
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </main>
      </div>
    );
  }

  // CHECKOUT PAGE
  if (currentPage === 'checkout') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage('cart')}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-6">
          <form onSubmit={handleCheckout} className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <User size={20} className="text-orange-500" />
                <h3 className="font-semibold text-gray-800">Delivery Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={orderDetails.name}
                    onChange={(e) => setOrderDetails({ ...orderDetails, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
                  <input
                    type="text"
                    required
                    value={orderDetails.address}
                    onChange={(e) => setOrderDetails({ ...orderDetails, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="123 Main Street, Apt 4B"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={orderDetails.phone}
                    onChange={(e) => setOrderDetails({ ...orderDetails, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard size={20} className="text-orange-500" />
                <h3 className="font-semibold text-gray-800">Payment Method</h3>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={orderDetails.paymentMethod === 'card'}
                    onChange={(e) => setOrderDetails({ ...orderDetails, paymentMethod: e.target.value })}
                    className="w-4 h-4 text-orange-500"
                  />
                  <span className="font-medium">Credit/Debit Card</span>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-500 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={orderDetails.paymentMethod === 'cash'}
                    onChange={(e) => setOrderDetails({ ...orderDetails, paymentMethod: e.target.value })}
                    className="w-4 h-4 text-orange-500"
                  />
                  <span className="font-medium">Cash on Delivery</span>
                </label>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm text-gray-600">
                    <span>{item.quantity}x {item.name}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getTotalPrice()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>${getDeliveryFee().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-800">
                  <span>Total</span>
                  <span>${getFinalTotal()}</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-lg"
            >
              Place Order - ${getFinalTotal()}
            </button>
          </form>
        </main>
      </div>
    );
  }

  // SUCCESS PAGE
  if (currentPage === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="text-4xl">✓</div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Placed!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your order! Your food will be delivered to <strong>{orderDetails.address}</strong> soon.
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">Order Total</p>
            <p className="text-2xl font-bold text-orange-500">${getFinalTotal()}</p>
          </div>
          <p className="text-sm text-gray-500">Redirecting to home page...</p>
        </div>
      </div>
    );
  }
}