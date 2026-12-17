import React, { Component } from "react";

class AddRow extends Component {
  render() {
    let productos = [];

    try {
      productos = typeof this.props.completeArray  === "string" 
      ? JSON.parse(this.props.completeArray  || [])
      : this.props.completeArray || [];
    }
    catch (error) {
      console.error("Error interpretando la orden:", error);
    }
    if (!Array.isArray(productos)) {
      productos = [];
    }

        return (
      <>
        {productos.map((producto, index) => (
          <tr key={index}>
            <td>{producto.type}</td>
            <td>{producto.option}</td>
            <td>{producto.quantity}</td>
          </tr>
        ))}
      </>
    );
    
  }
}

export default AddRow;
