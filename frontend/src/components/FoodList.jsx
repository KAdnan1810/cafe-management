// import React, { useEffect, useState } from 'react';
// import api from '../services/api';

// const FoodList = ({ user }) => {
//   const [foods, setFoods] = useState([]);
//   const [search, setSearch] = useState('');

//   const loadFoods = async () => {
//     const res = await api.get('/foods');
//     setFoods(res.data);
//   };

//   useEffect(() => {
//     loadFoods();
//   }, []);

//   const handleAddToCart = async (foodId) => {
//     if (!user || user.role !== 'CUSTOMER') {
//       alert('Please login as customer');
//       return;
//     }
//     await api.post('/cart', {
//       customerId: user.id,
//       foodId,
//       quantity: 1,
//     });
//     alert('Added to cart');
//   };

//   const filtered = foods.filter(f =>
//     f.foodName.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div>
//       <h2>Menu</h2>
//       <input
//         placeholder="Search food"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />
//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
//         {filtered.map(food => (
//           <div key={food.foodId} style={{ border: '1px solid #ccc', padding: '10px', width: 200 }}>
//             <h4>{food.foodName}</h4>
//             <p>{food.foodCategory}</p>
//             <p>{food.foodDesc}</p>
//             <p><b>₹{food.foodPrice}</b></p>
//             {user && user.role === 'CUSTOMER' && (
//               <button onClick={() => handleAddToCart(food.foodId)}>Add to cart</button>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FoodList;




// FoodList.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';

const FoodList = ({ user }) => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState('');

  const loadFoods = async () => {
    const res = await api.get('/foods');
    setFoods(res.data);
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const handleAddToCart = async (foodId) => {
    if (!user || user.role !== 'CUSTOMER') {
      alert('Please login as customer');
      return;
    }

    // First fetch the user's cart
    const cartRes = await api.get('/cart', { params: { customerId: user.id } });
    const cart = cartRes.data || [];

    // Check if item already exists
    const existing = cart.find(c => c.food?.foodId === foodId);

    if (existing) {
      // Update quantity instead of adding new item
      await api.put(`/cart/${existing.cartId}`, {
        quantity: existing.quantity + 1
      });
    } else {
      // Add new item
      await api.post('/cart', {
        customerId: user.id,
        foodId,
        quantity: 1
      });
    }

    alert('Added to cart!');
  };


  const filtered = foods.filter(f =>
    f.foodName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h1>
        <p className="text-gray-600">Handcrafted with love, served with joy</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search your favorite dish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-amber-500 shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filtered.map(food => (
          <div key={food.foodId} className="card">
            {/* {food.image ? (
              <img src={food.image} alt={food.foodName} className="w-full h-48 object-cover" />
            ) : (
              <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-48" />
            )} */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">{food.foodName}</h3>
              <p className="text-amber-600 font-medium mt-1">{food.foodCategory}</p>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">{food.foodDesc}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold text-amber-700">₹{food.foodPrice}</span>
                {user?.role === 'CUSTOMER' && (
                  <button
                    onClick={() => handleAddToCart(food.foodId)}
                    className="btn-primary text-sm py-2 px-5"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 text-lg">No food found matching your search.</p>
      )}
    </div>
  );
};

export default FoodList;