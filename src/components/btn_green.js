
import React, { Component } from "react";
import { withRouter } from "react-router-dom";

class BtnGreen extends Component {
  constructor(props) {
    super(props);

    this.onClick = this.onClick.bind(this);
  }

  onClick(e) {
    e.preventDefault();

    localStorage.setItem("name", this.props.name);
    localStorage.setItem("num", this.props.num);
    localStorage.setItem("nametable", this.props.nametable);

        console.log("Datos guardados:", {
        name: localStorage.getItem("name"),
        num: localStorage.getItem("num"),
        table: localStorage.getItem("nametable")
    });


    this.props.history.push(this.props.ruta);
  }

  render() {
    return (
      <button
        type="button"
        className="btn-green"
        onClick={this.onClick}
      >
        {this.props.btntext}
      </button>
    );
  }
}

export default withRouter(BtnGreen);
