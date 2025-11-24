// import React, { useState } from 'react';
// import api from '../services/api';

// const RegisterPage = () => {
//   const [form, setForm] = useState({
//     custName: '',
//     emailId: '',
//     custPassword: '',
//     custAddress: '',
//     contactNo: '',
//     custLocation: '',
//   });
//   const [message, setMessage] = useState(null);

//   const handleChange = (e) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post('/customers', form);
//       setMessage('Registered successfully! You can login now.');
//     } catch (err) {
//       setMessage('Registration failed');
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: '0 auto' }}>
//       <h2>Customer Registration</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name:</label>
//           <input name="custName" value={form.custName} onChange={handleChange} required />
//         </div>
//         <div>
//           <label>Email:</label>
//           <input name="emailId" value={form.emailId} onChange={handleChange} required />
//         </div>
//         <div>
//           <label>Password:</label>
//           <input type="password" name="custPassword" value={form.custPassword} onChange={handleChange} required />
//         </div>
//         <div>
//           <label>Address:</label>
//           <input name="custAddress" value={form.custAddress} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Contact No:</label>
//           <input name="contactNo" value={form.contactNo} onChange={handleChange} />
//         </div>
//         <div>
//           <label>Location:</label>
//           <input name="custLocation" value={form.custLocation} onChange={handleChange} />
//         </div>
//         <button type="submit">Register</button>
//       </form>
//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default RegisterPage;



// components/RegisterPage.jsx
import React, { useState } from 'react';
import api from '../services/api';

const RegisterPage = () => {
  const [form, setForm] = useState({
    custName: '',
    emailId: '',
    custPassword: '',
    custAddress: '',
    contactNo: '',
    custLocation: '',
  });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      await api.post('/customers', form);
      setMessage('Registration successful! You can now login.');
      setForm({
        custName: '', emailId: '', custPassword: '',
        custAddress: '', contactNo: '', custLocation: ''
      });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-amber-900">Join Café Bliss</h1>
          <p className="text-gray-600 mt-3">Create your account and start ordering</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <input name="custName" placeholder="Full Name" value={form.custName} onChange={handleChange} className="input-field" required />
            <input name="emailId" type="email" placeholder="Email Address" value={form.emailId} onChange={handleChange} className="input-field" required />
            <input name="custPassword" type="password" placeholder="Password" value={form.custPassword} onChange={handleChange} className="input-field" required />
            <input name="contactNo" placeholder="Phone Number" value={form.contactNo} onChange={handleChange} className="input-field" />
            <input name="custAddress" placeholder="Full Address" value={form.custAddress} onChange={handleChange} className="md:col-span-2 input-field" />
            <input name="custLocation" placeholder="City / Area" value={form.custLocation} onChange={handleChange} className="input-field" />

            <div className="md:col-span-2">
              <button type="submit" disabled={loading} className="w-full btn-primary py-4 text-lg font-semibold">
                {loading ? 'Creating Account...' : 'Register Now'}
              </button>
            </div>
          </form>

          {message && (
            <p className={`text-center mt-6 text-lg font-medium ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;