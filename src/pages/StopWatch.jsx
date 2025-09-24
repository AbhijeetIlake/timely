import React, { Component } from "react";
import "../styles/StopWatch.css"

class StopWatch extends Component {
  constructor(props) {
    super(props);
    this.state = {
      second: 0,
      minute: 0,
    };
  }

  start = () => {
    this.timer = setInterval(() => {
      this.setState({
        second: this.state.second === 59 ? 0 : this.state.second + 1,
        minute:
          this.state.second === 59 ? this.state.minute + 1 : this.state.minute,
      });
    }, 1000);
    const startButton = document.querySelector(".startBtn");
    startButton.disabled = true;
  };

  stop = () => {
    clearInterval(this.timer);
    const startButton = document.querySelector(".startBtn");
    startButton.disabled = false;
  };

  reset = () => {
    clearInterval(this.timer);
    this.setState({
      second: 0,
      minute: 0,
    });
    const startButton = document.querySelector(".startBtn");
    startButton.disabled = false;
  };
  render() {
    return (
      <div className="stopWatch">
        <h3 className="title">StopWatch</h3>
        <h1 className="time">
          {this.state.minute}:{this.state.second}
        </h1>
        <div className="buttons">
          <button onClick={this.start} className="Btn startBtn">
            <i class="fa fa-play" aria-hidden="true"></i> Start
          </button>
          <button onClick={this.stop} className="Btn stopBtn">
            <i class="fa fa-stop" aria-hidden="true"></i> Stop</button>
          <button onClick={this.reset} className="Btn resetBtn">
            <i class="fa fa-rotate-right" aria-hidden="true"></i> Reset</button>
        </div>
      </div>
    );
  }
}

export default StopWatch;
