// Write your code here.
// LettersCalculator/index.js
import React, { Component } from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {
    textInput: '',
  }

  onChangeInput = event => {
    this.setState({ textInput: event.target.value })
  }

  render() {
    const { textInput } = this.state
    const letterCount = textInput.replace(/[^a-zA-Z]/g, '').length

    return (
      <div className="calculator-app-container">
        <div className="calculator-container">
          <h1 className="heading">Calculate the Letters you enter</h1>
          <label htmlFor="phraseInput" className="label">
            Enter the phrase
          </label>
          <input
            id="phraseInput"
            type="text"
            className="text-input"
            placeholder="Enter the phrase"
            onChange={this.onChangeInput}
            value={textInput}
          />
          <p className="letter-count">No.of letters: {letterCount}</p>
        </div>
        <div className="image-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="calculator-image"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
