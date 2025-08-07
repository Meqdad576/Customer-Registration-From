import React, { useState } from 'react';
import jsPDF from 'jspdf';
import './index.css';

const CustomerDetailsForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Valid email is required';
    if (!formData.phone || !/^03\d{9}$/.test(formData.phone))
      newErrors.phone = 'Valid phone starting with 03 required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State/Province is required';
    if (!formData.zip || !/^\d{5}$/.test(formData.zip)) newErrors.zip = 'Valid 5-digit ZIP is required';
    if (!formData.country) newErrors.country = 'Country is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedData(formData);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        country: '',
        notes: '',
      });
      setErrors({});
      alert('Customer information submitted!');
    } else {
      alert('Please fix the validation errors.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Customer Information', 20, 20);
    let y = 30;
    Object.entries(submittedData).forEach(([key, value]) => {
      doc.text(`${key.toUpperCase()}: ${value}`, 20, y);
      y += 10;
    });
    doc.save('customer-info.pdf');
  };

  const handleEdit = () => {
    setFormData(submittedData);
    setSubmittedData(null);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      country: '',
      notes: '',
    });
    setErrors({});
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* ---------------- FORM ---------------- */}
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-white via-blue-50 to-purple-100 rounded-xl shadow-xl space-y-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-blue-800 mb-6">
          Customer Details
        </h2>

        {[
          { label: 'Full Name', name: 'name' },
          { label: 'Email', name: 'email' },
          { label: 'Phone Number', name: 'phone' },
          { label: 'Address', name: 'address' },
          { label: 'City', name: 'city' },
          { label: 'State / Province', name: 'state' },
          { label: 'ZIP / Postal Code', name: 'zip' },
          { label: 'Country', name: 'country' },
        ].map(({ label, name }) => (
          <div key={name}>
            <label className="block font-semibold text-gray-700 mb-1">{label}</label>
            <input
              type="text"
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400"
            />
            {errors[name] && (
              <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
            )}
          </div>
        ))}

        <div>
          <label className="block font-semibold text-gray-700 mb-1">
            Order Notes (optional)
          </label>
          <textarea
            name="notes"
            rows="4"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md"
        >
          Submit
        </button>
      </form>

      {/* ---------------- SUBMITTED INFO ---------------- */}
      {submittedData && (
        <div className="mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-center text-green-700 mb-4">
            Submitted Customer Information
          </h3>

          <div className="space-y-2 text-gray-700 mb-6">
            {Object.entries(submittedData).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b pb-1">
                <span className="font-medium capitalize">{key.replace('_', ' ')}:</span>
                <span>{value || '—'}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={handlePrint}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              🖨️ Print
            </button>
            <button
              onClick={handleDownloadPDF}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              📄 Download PDF
            </button>
            <button
              onClick={handleEdit}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
            >
              ♻️ Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetailsForm;
