
import React, { Component } from "react";

class Tables extends Component {

  handleChange() {
    this.props.changeTitle(this.props.number);
  }

  render() {
    const isSelected =
      this.props.selectedTable === this.props.number;

    return (
      <button
        className={this.props.CSSclass}
        onClick={() => this.handleChange()}
        style={{
          backgroundColor: isSelected ? "#a8c82f" : null
        }}
      >
        {this.props.number}
      </button>
    );
  }
}

export default Tables;
