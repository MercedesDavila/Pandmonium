import React, { Component } from "react";

class Bars extends Component {
  constructor(props) {
    super(props);
    this.state = {
      background: null
    };

    this.changeColor = this.changeColor.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  changeColor() {
    if (this.state.background == null) {
      this.setState({
        background: "#39bf4d"
      });
    } else {
      this.setState({
        background: null
      });
    }
  }

  handleChange(e) {
    const title = this.props.number;
    const background = this.state.background == null ? "#39bf4d" : null;

    this.setState({ background: background });
    this.props.changeTitle(title, background);
  }

  render() {
    return (
      <button
        className="bars-btn"
        onClick={this.handleChange}
        style={{ backgroundColor: this.state.background }}
      >
        {this.props.number}
      </button>
    );
  }
}
export default Bars;
