import './index.css'
import {Component} from 'react'

class Stopwatch extends Component {
  state = {minutes: 0, seconds: 0}

  startStopwatch = () => {
    this.timer = setInterval(this.start, 1000)
  }

  start = () => {
    const {minutes, seconds} = this.state
    const totalSeconds = minutes * 60 + seconds + 1
    const newMinutes = Math.floor(totalSeconds / 60)
    const newSeconds = Math.floor(totalSeconds % 60)
    this.setState({minutes: newMinutes, seconds: newSeconds})
  }

  stopStopwatch = () => {
    clearInterval(this.timer)
  }

  resetStopwatch = () => {
    clearInterval(this.timer)
    this.setState({minutes: 0, seconds: 0})
  }

  render() {
    const {minutes, seconds} = this.state

    return (
      <div className="main-container">
        <h1 className="main-heading">Stopwatch</h1>
        <div className="stopwatch-container">
          <div className="stopwatch-heading">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              className="stopwatch"
              alt="stopwatch"
            />
            <p className="heading">Timer</p>
          </div>
          <h1 className="time">
            {minutes > 9 ? minutes : `0${minutes}`}:
            {seconds > 9 ? seconds : `0${seconds}`}
          </h1>
          <div className="btn-container">
            <button
              className="btn start"
              type="button"
              onClick={this.startStopwatch}
            >
              Start
            </button>
            <button
              className="btn Stop"
              type="button"
              onClick={this.stopStopwatch}
            >
              Stop
            </button>
            <button
              className="btn Reset"
              type="button"
              onClick={this.resetStopwatch}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
