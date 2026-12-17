import React, { Component } from "react";
import ItemList from "./item-list";

class BtnAdd extends Component {
  constructor(props) {
    super(props);
    this.state = {
      orden: [],
    };
    this.addOrden = this.addOrden.bind(this);
    this.deleteOrden = this.deleteOrden.bind(this);
  }

  addOrden(e) {
    e.preventDefault();
    const nuevaOrden = [
      ...this.state.orden,
      {
        type: this.props.valueType,
        option: this.props.valueOption,
        quantity: this.props.quantity,
      },
    ];

    this.setState({
      orden: nuevaOrden,
    });

    localStorage.setItem("orden", JSON.stringify(nuevaOrden));
  }

  deleteOrden(index) {
    const nuevaOrden = [...this.state.orden];

    nuevaOrden.splice(index, 1);

    this.setState({
      orden: nuevaOrden,
    });

    localStorage.setItem("orden", JSON.stringify(nuevaOrden));
  }

  render() {
    return (
      <div>
        <button
          type="button"
          className={this.props.className}
          onClick={this.addOrden}
        >
          {this.props.btntext}
        </button>

        <ItemList itemName={this.state.orden} deleteOrden={this.deleteOrden} />
        {/* itemName cambia según el nombre del producto que se añada */}
      </div>
    );
  }
}

export default BtnAdd;
