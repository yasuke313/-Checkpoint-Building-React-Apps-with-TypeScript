// Converting a class component from JavaScript to TypeScript
// Class components manage state, so we need to define what that state looks like
// This way TypeScript can catch bugs if we try to access a property that doesn't exist

import React, { Component } from "react";

// Define the shape of our state
// We're saying "this component will have a count property that's always a number"
interface CounterState {
  count: number;
}

// We could define props here if the component accepted any
// For now, it's empty, but it's good to have the interface ready
interface CounterProps {
  // Nope, no props needed for this one!
}

// Our Counter component - note the two types in angle brackets
// Component<CounterProps, CounterState> tells TypeScript what to expect
// If we try to do something weird like this.state.foo, TypeScript will complain
class Counter extends Component<CounterProps, CounterState> {
  // Start with our initial state
  // TypeScript knows that count must be a number because we said so in CounterState
  state: CounterState = {
    count: 0,
  };

  // This arrow function increases the count by 1
  // Arrow functions are great here because they automatically bind 'this' correctly
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Every class component needs a render method
  // This is where we return the JSX that becomes our UI
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
