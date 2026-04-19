import React from 'react'
import { useState, useEffect, useRef } from 'react';
export default function ProdForm({onAdd,editData}) {

    // 1. Controlled State 
  const [formData, setFormData] = useState({ name: '', price: '' });

  // 2. Uncontrolled Refs 
  const qtyRef = useRef();
  const catRef = useRef();

  
  useEffect(() => {
    if (editData) {
      setFormData({ name: editData.name, price: editData.price });
      qtyRef.current.value = editData.quantity;
      catRef.current.value = editData.category;
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
   
    const quantity = qtyRef.current.value;
    const category = catRef.current.value;

   
    onAdd({
      ...formData,
      quantity,
      category
    });

   
    setFormData({ name: '', price: '' });
    qtyRef.current.value = '';
    catRef.current.value = '';
  };
    // const [formData, setFormData] = useState({
    //     name: '', price: '', quantity: '', category: '', freeShipping: false
    //   });
    
    //   const handleSubmit = (e) => {
    //     e.preventDefault();
    //     onAdd(formData);
    //     setFormData({ name: '', price: '', quantity: '', category: '', freeShipping: false });
    //   };
  return (
    <form className="form-section" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Product Name </label>
        <input 
          value={formData.name} 
          onChange={(e) => setFormData({...formData, name: e.target.value})} 
          placeholder="Enter Name"
        />
      </div>

      <div className="input-group">
        <label>Product Price </label>
        <input 
          type='number'
          value={formData.price} 
          onChange={(e) => setFormData({...formData, price: e.target.value})} 
          placeholder="Enter Price"
        />
      </div>

      <div className="input-group">
        <label>Product Quantity </label>
        <input ref={qtyRef} placeholder="Quantity" />
      </div>

      <div className="input-group">
        <label>Product Category </label>
        <input ref={catRef} placeholder="Category" />
      </div>

      <button type="submit" className="add-btn">
        {editData ? 'Update Product' : 'Add New Product'}
      </button>
    </form>
    // <form className="product-form" onSubmit={handleSubmit}>
    //   <input 
    //     placeholder="Product Name" 
    //     value={formData.name}
    //     onChange={(e) => setFormData({...formData, name: e.target.value})}
    //   />
    //   <input 
    //     placeholder="Price" 
    //     type="number"
    //     value={formData.price}
    //     onChange={(e) => setFormData({...formData, price: e.target.value})}
    //   />
     
    //   <button type="submit">Add New Product</button>
    // </form>
  )
}

// uncontroled ---> uesref
