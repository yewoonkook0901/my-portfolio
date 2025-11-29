import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";


function SampleComponent() {
  return <h1>Hello from Unit Test</h1>;
}

test("renders sample component text", () => {
  render(<SampleComponent />);

  const headingElement = screen.getByText(/Hello from Unit Test/i);

  expect(headingElement).toBeInTheDocument();
});
