// import React, { useEffect, useState } from 'react';
// import api from '../services/api';

// const OrdersPage = ({ user }) => {
//   const [orders, setOrders] = useState([]);

//   const loadOrders = async () => {
//     if (!user) return;
//     const res = await api.get('/orders', { params: { customerId: user.id } });
//     setOrders(res.data);
//   };

//   useEffect(() => {
//     loadOrders();
//   }, [user]);

//   if (!user || user.role !== 'CUSTOMER') {
//     return <p>Please login as customer to view orders.</p>;
//   }

//   return (
//     <div>
//       <h2>Your Orders</h2>
//       {orders.length === 0 && <p>No orders yet.</p>}
//       {orders.map(order => (
//         <div key={order.orderId} style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
//           <p>Order ID: {order.orderId}</p>
//           <p>Date: {order.orderDate}</p>
//           <p>Status: {order.orderStatus}</p>
//           <p>Total: ₹{order.totalBill}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default OrdersPage;



// components/OrdersPage.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';

const OrdersPage = ({ user }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      api.get('/orders', { params: { customerId: user.id } }).then(res => setOrders(res.data));
    }
  }, [user]);

  if (!user || user.role !== 'CUSTOMER') {
    return <div className="text-center py-20 text-gray-500">Login as customer to view orders.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-10">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">No orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.orderId} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-mono font-bold">#{order.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p>{new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.orderStatus === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                    order.orderStatus === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {order.orderStatus}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="text-2xl font-bold text-amber-700">₹{order.totalBill}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;