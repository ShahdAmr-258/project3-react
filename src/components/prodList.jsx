import React from 'react'

export default function ProdList({ products, onDelete, onEdit }) {


  return (
    <div style={{ marginTop: '20px', overflowX: 'auto' }}>
      <table className="product-table">
        <thead>
          <tr>
            <th>id</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Free shipping</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
         
          {products.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center' }}>No products added yet.</td>
            </tr>
          ) : (
            products.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>
                <td>{item.category}</td>
               
                <td>{item.freeShipping ? 'Yes' : 'No'}</td>
                <td>
                  <button 
                    className="edit-btn" 
                    onClick={() => onEdit(item)}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-btn" 
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>


    // <table className="product-table">
    //   <thead>
    //     <tr>
    //       <th>ID</th>
    //       <th>Name</th>
    //       <th>Price</th>
    //       <th>Action</th>
    //     </tr>
    //   </thead>
    //   <tbody>
    //     {products.map((item) => (
    //       <tr key={item.id}>
    //         <td>{item.id}</td>
    //         <td>{item.name}</td>
    //         <td>{item.price}</td>
    //         <td>
    //           <button onClick={() => onDelete(item.id)}>Delete</button>
    //           <button>Edit</button>
    //         </td>
    //       </tr>
    //     ))}
    //   </tbody>
    // </table>
  )
}
