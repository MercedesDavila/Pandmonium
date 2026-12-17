import React, { Component } from "react";

class InputIncreaseDecrease extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0
    };
    this.Increase = this.Increase.bind(this);
    this.Decrease = this.Decrease.bind(this);
  }

  Increase() {
    const newCounter = this.state.counter + 1;
    this.setState({ counter: newCounter });
    this.props.ChangeQuantity(newCounter);
  }

  Decrease() {
    const newCounter = Math.max(0, this.state.counter - 1);
    this.setState({ counter: newCounter });
    this.props.ChangeQuantity(newCounter);
  }

  render() {
    return (
      <div className="form-inc-dec">
        <button type="button" className="btn-inc-dec" onClick={this.Decrease}>
          -
        </button>
        <input
          type="number"
          className="pizza-input"
          value={this.state.counter}
          readOnly
        ></input>
        <button
          type="button"
          className="btn-inc-dec increase"
          onClick={this.Increase}
        >
          +
        </button>
      </div>
    );
  }
}

export default InputIncreaseDecrease;
