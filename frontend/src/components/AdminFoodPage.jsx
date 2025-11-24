// import React, { useEffect, useState } from 'react';
// import api from '../services/api';

// const AdminFoodPage = ({ user }) => {
//   const [foods, setFoods] = useState([]);
//   const [form, setForm] = useState({
//     foodName: '',
//     foodType: '',
//     foodCategory: '',
//     foodDesc: '',
//     foodPrice: 0,
//     image: '',
//   });
//   const [editingId, setEditingId] = useState(null);

//   const loadFoods = async () => {
//     const res = await api.get('/foods');
//     setFoods(res.data);
//   };

//   useEffect(() => {
//     loadFoods();
//   }, []);

//   if (!user || user.role !== 'ADMIN') {
//     return <p>Only admin can manage foods.</p>;
//   }

//   const handleChange = (e) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (editingId) {
//       await api.put(`/foods/${editingId}`, form);
//     } else {
//       await api.post('/foods', form);
//     }
//     setForm({
//       foodName: '',
//       foodType: '',
//       foodCategory: '',
//       foodDesc: '',
//       foodPrice: 0,
//       image: '',
//     });
//     setEditingId(null);
//     loadFoods();
//   };

//   const handleEdit = (food) => {
//     setEditingId(food.foodId);
//     setForm({
//       foodName: food.foodName,
//       foodType: food.foodType,
//       foodCategory: food.foodCategory,
//       foodDesc: food.foodDesc,
//       foodPrice: food.foodPrice,
//       image: food.image || '',
//     });
//   };

//   const handleDelete = async (id) => {
//     await api.delete(`/foods/${id}`);
//     loadFoods();
//   };

//   return (
//     <div>
//       <h2>Manage Foods</h2>
//       <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//         <input name="foodName" placeholder="Name" value={form.foodName} onChange={handleChange} required />
//         <input name="foodType" placeholder="Type" value={form.foodType} onChange={handleChange} />
//         <input name="foodCategory" placeholder="Category" value={form.foodCategory} onChange={handleChange} />
//         <input name="foodDesc" placeholder="Description" value={form.foodDesc} onChange={handleChange} />
//         <input name="foodPrice" type="number" placeholder="Price" value={form.foodPrice} onChange={handleChange} />
//         <input name="image" placeholder="Image url" value={form.image} onChange={handleChange} />
//         <button type="submit">{editingId ? 'Update' : 'Add'} Food</button>
//       </form>

//       <div>
//         {foods.map(food => (
//           <div key={food.foodId} style={{ borderBottom: '1px solid #ccc', padding: '5px 0' }}>
//             <b>{food.foodName}</b> - ₹{food.foodPrice} ({food.foodCategory})
//             <button onClick={() => handleEdit(food)} style={{ marginLeft: 10 }}>Edit</button>
//             <button onClick={() => handleDelete(food.foodId)} style={{ marginLeft: 10 }}>Delete</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminFoodPage;



// components/AdminFoodPage.jsx
// import React, { useEffect, useState } from 'react';
// import api from '../services/api';
// import { Edit2, Trash2, Plus } from 'lucide-react';

// const AdminFoodPage = ({ user }) => {
//   const [foods, setFoods] = useState([]);
//   const [form, setForm] = useState({ foodName: '', foodType: '', foodCategory: '', foodDesc: '', foodPrice: '', image: '' });
//   const [editingId, setEditingId] = useState(null);

//   const loadFoods = async () => {
//     const res = await api.get('/foods');
//     setFoods(res.data);
//   };

//   useEffect(() => { loadFoods(); }, []);

//   if (!user || user.role !== 'ADMIN') {
//     return <div className="text-center py-20 text-2xl text-red-600">Access Denied. Admins only.</div>;
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (editingId) {
//       await api.put(`/foods/${editingId}`, form);
//     } else {
//       await api.post('/foods', form);
//     }
//     setForm({ foodName: '', foodType: '', foodCategory: '', foodDesc: '', foodPrice: '', image: '' });
//     setEditingId(null);
//     loadFoods();
//   };

//   const handleEdit = (food) => {
//     setEditingId(food.foodId);
//     setForm({ ...food });
//     window.scrollTo(0, 0);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Delete this food item?')) {
//       await api.delete(`/foods/${id}`);
//       loadFoods();
//     }
//   };

//   return (
//     <div className="max-w-6xl mx-auto">
//       <h1 className="text-4xl font-bold text-center mb-10">Manage Menu</h1>

//       <div className="bg-white rounded-2xl shadow-xl p-8 mb-10">
//         <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Food' : 'Add New Food'}</h2>
//         <form onSubmit={handleSubmit} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <input name="foodName" placeholder="Food Name" value={form.foodName} onChange={(e) => setForm({...form, [e.target.name]: e.target.value})} className="input-field" required />
//           <input name="foodType" placeholder="Type (Veg/Non-Veg)" value={form.foodType} onChange={handleChange} className="input-field" />
//           <input name="foodCategory" placeholder="Category (e.g. Beverages)" value={form.foodCategory} onChange={handleChange} className="input-field" />
//           <input name="foodDesc" placeholder="Description" value={form.foodDesc} onChange={handleChange} className="md:col-span-2 lg:col-span-1 input-field" />
//           <input name="foodPrice" type="number" placeholder="Price" value={form.foodPrice} onChange={handleChange} className="input-field" required />
//           <input name="image" placeholder="Image URL (optional)" value={form.image} onChange={handleChange} className="md:col-span-2 lg:col-span-1 input-field" />
//           <button type="submit" className="btn-primary py-3 text-lg flex items-center justify-center gap-2">
//             {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
//             {editingId ? 'Update' : 'Add'} Food
//           </button>
//         </form>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {foods.map(food => (
//           <div key={food.foodId} className="bg-white rounded-xl shadow-md overflow-hidden">
//             {food.image && <img src={food.image} alt="" className="w-full h-48 object-cover" />}
//             <div className="p-6">
//               <h3 className="text-xl font-bold">{food.foodName}</h3>
//               <p className="text-amber-600 font-medium">{food.foodCategory}</p>
//               <p className="text-gray-600 text-sm my-2">{food.foodDesc}</p>
//               <div className="flex justify-between items-center mt-4">
//                 <span className="text-2xl font-bold text-amber-700">₹{food.foodPrice}</span>
//                 <div className="flex gap-2">
//                   <button onClick={() => handleEdit(food)} className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"><Edit2 size={18}/></button>
//                   <button onClick={() => handleDelete(food.foodId)} className="p-2 bg-red-100 text-red-700 rounded hover:bg-red-200"><Trash2 size={18}/></button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const handleChange = (e) => {
//   setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
// };

// export default AdminFoodPage;



// components/AdminFoodPage.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Edit2, Trash2, Plus } from 'lucide-react';

const AdminFoodPage = ({ user }) => {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({
    foodName: '',
    foodType: '',
    foodCategory: '',
    foodDesc: '',
    foodPrice: '',
    image: '',
  });
  const [editingId, setEditingId] = useState(null);

  const loadFoods = async () => {
    try {
      const res = await api.get('/foods');
      setFoods(res.data);
    } catch (err) {
      alert('Failed to load foods');
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="text-center py-20 text-2xl font-bold text-red-600">
        Access Denied — Admins Only
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'foodPrice' ? parseFloat(value) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.foodName || !form.foodPrice || !form.foodCategory) {
      alert('Name, Price and Category are required!');
      return;
    }

    try {
      if (editingId) {
        await api.put(`/foods/${editingId}`, form);
      } else {
        await api.post('/foods', form);
      }

      setForm({
        foodName: '',
        foodType: '',
        foodCategory: '',
        foodDesc: '',
        foodPrice: '',
        image: '',
      });
      setEditingId(null);
      loadFoods();
      alert(editingId ? 'Food updated!' : 'Food added successfully!');
    } catch (err) {
      alert('Error saving food item');
    }
  };

  const handleEdit = (food) => {
    setEditingId(food.foodId);
    setForm({
      foodName: food.foodName || '',
      foodType: food.foodType || '',
      foodCategory: food.foodCategory || '',
      foodDesc: food.foodDesc || '',
      foodPrice: food.foodPrice || '',
      image: food.image || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this food item permanently?')) return;
    try {
      await api.delete(`/foods/${id}`);
      loadFoods();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Manage Menu</h1>

      {/* Add / Edit Form */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6 text-amber-700">
          {editingId ? 'Edit Food Item' : 'Add New Food Item'}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <input
            type="text"
            name="foodName"
            placeholder="Food Name *"
            value={form.foodName}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="text"
            name="foodType"
            placeholder="Type (Veg / Non-Veg)"
            value={form.foodType}
            onChange={handleChange}
            className="input-field"
          />
          <input
            type="text"
            name="foodCategory"
            placeholder="Category (e.g. Beverages, Snacks) *"
            value={form.foodCategory}
            onChange={handleChange}
            className="input-field"
            required
          />
          <textarea
            name="foodDesc"
            placeholder="Description"
            value={form.foodDesc}
            onChange={handleChange}
            rows="3"
            className="input-field md:col-span-2 lg:col-span-1"
          />
          <input
            type="number"
            name="foodPrice"
            placeholder="Price (₹) *"
            value={form.foodPrice}
            onChange={handleChange}
            className="input-field"
            min="1"
            step="0.01"
            required
          />
          {/* <input
            type="url"
            name="image"
            placeholder="Image URL (optional)"
            value={form.image}
            onChange={handleChange}
            className="input-field lg:col-span-2"
          /> */}

          <div className="md:col-span-2 lg:col-span-3 flex gap-4">
            <button
              type="submit"
              className="btn-primary py-3 px-8 text-lg font-semibold flex items-center gap-2"
            >
              {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
              {editingId ? 'Update Food' : 'Add Food'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({ foodName: '', foodType: '', foodCategory: '', foodDesc: '', foodPrice: '', image: '' });
                }}
                className="btn-secondary py-3 px-8 text-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Food List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {foods.map(food => (
          <div key={food.foodId} className="card group">
            {/* {food.image ? (
              <img src={food.image} alt={food.foodName} className="w-full h-48 object-cover rounded-t-xl" />
            ) : (
              <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-48 flex items-center justify-center text-gray-400">
                No Image
              </div>
            )} */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">{food.foodName}</h3>
              <p className="text-amber-600 font-medium">{food.foodCategory}</p>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{food.foodDesc}</p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-2xl font-bold text-amber-700">₹{food.foodPrice}</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => handleEdit(food)}
                    className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(food.foodId)}
                    className="p-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {foods.length === 0 && (
        <p className="text-center text-gray-500 text-lg mt-10">No food items yet. Add one above!</p>
      )}
    </div>
  );
};

export default AdminFoodPage;