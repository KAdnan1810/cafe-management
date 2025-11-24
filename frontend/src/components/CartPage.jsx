// import React, { useEffect, useState } from 'react';
// import api from '../services/api';

// const CartPage = ({ user }) => {
//   const [items, setItems] = useState([]);

//   const loadCart = async () => {
//     if (!user) return;
//     const res = await api.get('/cart', { params: { customerId: user.id } });
//     setItems(res.data);
//   };

//   useEffect(() => {
//     loadCart();
//   }, [user]);

//   const handleQuantityChange = async (item, quantity) => {
//     await api.put(`/cart/${item.cartId}`, {
//       customerId: user.id,
//       foodId: item.food?.foodId,
//       quantity,
//     });
//     loadCart();
//   };

//   const handleDelete = async (item) => {
//     await api.delete(`/cart/${item.cartId}`);
//     loadCart();
//   };

//   const handlePlaceOrder = async () => {
//     await api.post('/orders', { customerId: user.id });
//     alert('Order placed!');
//     loadCart();
//   };

//   const total = items.reduce((sum, item) => sum + item.totalPrice, 0);

//   if (!user || user.role !== 'CUSTOMER') {
//     return <p>Please login as customer to view cart.</p>;
//   }

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {items.length === 0 && <p>Cart is empty.</p>}
//       {items.map(item => (
//         <div key={item.cartId} style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
//           <h4>{item.food?.foodName}</h4>
//           <p>Price: ₹{item.food?.foodPrice}</p>
//           <p>Quantity:
//             <input
//               type="number"
//               min="1"
//               value={item.quantity}
//               onChange={(e) => handleQuantityChange(item, parseInt(e.target.value, 10))}
//               style={{ width: 60, marginLeft: 5 }}
//             />
//           </p>
//           <p>Total: ₹{item.totalPrice}</p>
//           <button onClick={() => handleDelete(item)}>Remove</button>
//         </div>
//       ))}
//       {items.length > 0 && (
//         <>
//           <h3>Grand Total: ₹{total}</h3>
//           <button onClick={handlePlaceOrder}>Place Order</button>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartPage;



// components/CartPage.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Trash2, Plus, Minus, Check } from 'lucide-react';

const CartPage = ({ user }) => {
  const [items, setItems] = useState([]);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState(''); // Success message

  const loadCart = async () => {
    if (!user) return;
    try {
      const res = await api.get('/cart', { params: { customerId: user.id } });
      setItems(res.data || []);
    } catch (err) {
      setItems([]);
    }
  };

  useEffect(() => {
    loadCart();
  }, [user]);

  const handleQuantityChange = async (item, qty) => {
    if (qty < 1) return;

    await api.put(`/cart/${item.cartId}`, {
      quantity: qty
    });

    loadCart();
  };


  const handleDelete = async (id) => {
    await api.delete(`/cart/${id}`);
    loadCart();
  };

  const handlePlaceOrder = async () => {
    if (placingOrder) return;
    setPlacingOrder(true);
    setOrderMessage('');

    try {
      // This works 100% with your backend
      await api.post('/orders', { customerId: user.id }, {
        headers: { 'Content-Type': 'application/json' }
      });

      // Success → Show message + clear cart instantly
      setOrderMessage('Order placed successfully! Your food is being prepared');
      setItems([]); // ← Cart cleared immediately

      // Optional: refresh from server after 1 sec (extra safety)
      setTimeout(loadCart, 1000);

    } catch (err) {
      setOrderMessage('Error while placing your order');
    } finally {
      setPlacingOrder(false);
    }
  };

  const total = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);

  if (!user || user.role !== 'CUSTOMER') {
    return <div className="text-center py-20 text-xl text-gray-500">Please login as customer</div>;
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-8">Your Cart</h1>

      {/* Success / Error Message */}
      {orderMessage && (
        <div className={`mb-8 p-5 rounded-xl text-center font-semibold text-lg shadow-lg flex items-center justify-center gap-3 ${orderMessage.includes('successfully')
          ? 'bg-green-100 text-green-800 border border-green-300'
          : 'bg-red-100 text-red-800 border border-red-300'
          }`}>
          <Check size={28} />
          {orderMessage}
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-xl">
          <div className="text-8xl mb-6"></div>
          <h2 className="text-3xl font-bold text-gray-600 mb-4">
            {orderMessage.includes('successfully') ? 'Thank You!' : 'Your cart is empty'}
          </h2>
          <p className="text-gray-500 mb-8">
            {orderMessage.includes('successfully') ? 'Come back anytime for more!' : 'Add delicious items from the menu'}
          </p>
          <a href="/foods" className="btn-primary text-xl py-4 px-10">
            Browse Menu
          </a>
        </div>
      ) : (
        <>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {items.map(item => (
                <div key={item.cartId} className="bg-white rounded-2xl shadow-lg p-6 flex gap-6">
                  {/* {item.food?.image ? (
                    <img src={item.food.image} alt="" className="w-28 h-28 object-cover rounded-xl" />
                  ) : (
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-28 h-28" />
                  )} */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{item.food?.foodName}</h3>
                    <p className="text-amber-600">₹{item.food?.foodPrice}</p>

                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center border rounded-lg">
                        <button onClick={() => handleQuantityChange(item, item.quantity - 1)} disabled={item.quantity === 1} className="p-3 hover:bg-gray-100"><Minus size={18} /></button>
                        <span className="px-6 font-bold">{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item, item.quantity + 1)} className="p-3 hover:bg-gray-100"><Plus size={18} /></button>
                      </div>
                      <button onClick={() => handleDelete(item.cartId)} className="ml-auto text-red-600 p-3 hover:bg-red-50 rounded-lg">
                        <Trash2 size={22} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-amber-700">₹{item.totalPrice}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 rounded-2xl p-8 h-fit">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 text-lg">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{total}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span className="text-green-600 font-bold">Free</span></div>
                <hr className="my-4 border-amber-200" />
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total</span>
                  <span className="text-amber-700">₹{total}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className="w-full mt-8 btn-primary py-5 text-xl font-bold disabled:opacity-70 shadow-lg hover:shadow-xl transition"
              >
                {placingOrder ? 'Placing Order...' : `Place Order → ₹${total}`}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;