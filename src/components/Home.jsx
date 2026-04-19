import React, { useState } from 'react';
import ProdForm from './prodForm';
import ProdList from './prodList';
import './style.css'

const Home = () => {

    const [products, setProducts] = useState([]);
  const [editData, setEditData] = useState(null);

  const handleAddOrUpdate = (data) => {
    if (editData) {
      
      const updatedProducts = products.map((p) => 
        p.id === editData.id ? { ...data, id: p.id } : p
      );
      setProducts(updatedProducts);
      setEditData(null); 
    } else {
     
      setProducts([...products, { ...data, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };
//   const [products, setProducts] = useState([]);
//   const [editId, setEditId] = useState(null); 


//   const addProduct = (product) => {
//     setProducts([...products, { ...product, id: Date.now() }]);
//   };

  
//   const deleteProduct = (id) => {
//     setProducts(products.filter((p) => p.id !== id));
//   };

//   const handleEdit = (product) => {
//     setEditId(product.id);
//     setFormData(product); 
//   };
  return (
    <div className="home-container">
      <ProdForm onAdd={handleAddOrUpdate} editData={editData} />
      <ProdList 
        products={products} 
        onDelete={handleDelete} 
        onEdit={(item) => setEditData(item)} 
      />
    </div>
    // <div className="container">
    //   <h1 style={{ textAlign: 'center' }}>Product Management System</h1>
    
    //   <ProdForm onAdd={addProduct} />
     
    //   <ProdList products={products} onDelete={deleteProduct} />
    // </div>
  );
};

export default Home;