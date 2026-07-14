import { Component } from "react";

class Timer extends Component {
  state = {
    seconds: 0,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        seconds: prevState.seconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <h2>Таймер: {this.state.seconds} сек.</h2>
      </div>
    );
  }
}

export default Timer;