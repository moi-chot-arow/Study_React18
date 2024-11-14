import React from 'react';
import Header from './components/Header';
import './App.css'

export default class App extends React.Component {
  state = {
    count1: 0,
    count2: 1
  }

  countUp1 = () => {
    this.setState({ count1: this.state.count1 + 1, });
  }

  countBy2 = () => {
    this.setState({ count2: (this.state.count2 * 2) });
  }

  render() {
    return (
    <>
    <Header subject="React入門" message="state/props & sub-component ..." visible="OK" />

    <div id='count1'>
      <button className='counter-common counter1' onClick={this.countUp1}>
        <p>【+1】{this.state.count1}</p>
      </button>
    </div>

    <div id='count2'>
      <button className='counter-common counter2' onClick={this.countBy2}>
        <p>【x2】{this.state.count2}</p>
      </button>
    </div>
    </>
    );
  }
}
