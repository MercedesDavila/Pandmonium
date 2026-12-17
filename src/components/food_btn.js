import React, { Component } from "react";

class FoodBtn extends Component {
  constructor(props) {
    super(props);
    this.state = {
      background: null
    };
    this.onClick = this.onClick.bind(this);
  }

  onClick() {
    this.changeColor();
  }
  
  changeColor() {
    const background = this.state.background === null ? "#a8c82f" : null;
    this.setState({background});
    this.props.getIndex(this.props.indice, background);
  }

  render() {
    return (
      <button
        className="btn-product"
        onClick={this.onClick}
        style={{ backgroundColor: this.state.background }}
      >
        <img
          src={this.props.image}
          alt={this.props.alt}
          className={this.props.styleCSS}
        ></img>
      </button>
    );
  }
}

export default FoodBtn;
