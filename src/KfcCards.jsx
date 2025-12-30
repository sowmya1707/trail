import { Component } from "react";

class KfcCards extends Component {
  render() {
    return (
      <div style={{ width: "280px", border: "1px solid #ccc", padding: "15px"}}>
        <img src={this.props.src} alt={this.props.title} style={{ width: "100%" }} />
        <p>{this.props.badge}</p>
        <h4>{this.props.title}</h4>
        <p>₹ {this.props.price}</p>
        <button>{this.props.cta}</button>
        <p>{this.props.details}</p>
      </div>
    );
  }
}

export default KfcCards;
