// Converting a simple functional component from JavaScript to TypeScript
// The main goal is to add type safety so we catch errors before runtime

import React from "react";

// Define what props this component expects
// In this case, it needs a 'name' prop that's a string
interface GreetingProps {
  name: string;
}

// Create the component with TypeScript
// React.FC<GreetingProps> tells TypeScript "this is a functional component that takes GreetingProps"
// Now TypeScript will yell at us if someone tries to use <Greeting /> without a name prop
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
