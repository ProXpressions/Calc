"use client";
import { Orbit } from "lucide-react";
import React, { useState, ReactNode } from "react";

/**
 * Calculator Component
 * 
 * A modern, responsive calculator built with React and TailwindCSS.
 * Features:
 * - Basic arithmetic operations (+, -, x, ÷)
 * - Percentage calculations
 * - Clear and delete functionality
 * - Responsive design
 * - Scientific mode placeholder
 */
const Page = () => {
  // State for current input display and memory value
  const [input, setInput] = useState("");  // Stores the current input/result string
  // Array of calculator buttons with their properties
  type ButtonLabel = string | ReactNode;

  const buttons = [
    {
      label: "AC",
      className: "bg-gray-700 text-orange-400 font-bold",
      action: "clear",
    },
    {
      label: "DEL",
      className: "bg-gray-700 text-orange-400 font-bold",
      action: "delete",
    },
    {
      label: "%",
      className: "bg-gray-700 text-orange-400 font-bold",
      action: "symbol",
    },
    {
      label: "÷",
      className: "bg-orange-600 text-white font-bold",
      action: "symbol",
    },

    { label: "7", className: "bg-gray-800 text-white", action: "number" },
    { label: "8", className: "bg-gray-800 text-white", action: "number" },
    { label: "9", className: "bg-gray-800 text-white", action: "number" },
    {
      label: "x",
      className: "bg-orange-600 text-white font-bold",
      action: "symbol",
    },

    { label: "4", className: "bg-gray-800 text-white", action: "number" },
    { label: "5", className: "bg-gray-800 text-white", action: "number" },
    { label: "6", className: "bg-gray-800 text-white", action: "number" },
    {
      label: "-",
      className: "bg-orange-600 text-white font-bold",
      action: "symbol",
    },

    { label: "1", className: "bg-gray-800 text-white", action: "number" },
    { label: "2", className: "bg-gray-800 text-white", action: "number" },
    { label: "3", className: "bg-gray-800 text-white", action: "number" },
    {
      label: "+",
      className: "bg-orange-600 text-white font-bold",
      action: "symbol",
    },

    { label: <Orbit />, className: "bg-gray-800 text-white", action: "placeholder" },
    { label: "0", className: "bg-gray-800 text-white", action: "number" },
    { label: ".", className: "bg-gray-800 text-white", action: "number" },
    {
      label: "=",
      className: "bg-orange-600 text-white font-bold",
      action: "equals",
    },
  ];

  /**
   * Handles all button click events in the calculator
   * @param button - Object containing button properties
   * @param button.label - The display label/value of the button
   * @param button.action - The type of action ('number', 'symbol', 'clear', 'delete', 'equals', 'scientific')
   */
  const handleButtonClick = (button: { label: ButtonLabel; action: string }) => {
    if (button.action === "clear") {
      setInput("");
    } else if (button.action === "scientific") {
      alert("Scientific Mode Coming Soon");
    } 
    else if (button.action === "delete") {
      setInput((prevInput) => prevInput.slice(0, -1));
    } else if (button.action === "symbol") {
      setInput((prevInput) => prevInput + " " + button.label + " ");
    } else if (button.label === "%") {
      // When % is pressed, immediately calculate the percentage
      try {
        const parts = input.trim().split(/\s*([-+x÷])\s*/);
        if (parts.length >= 3) {
          const operator = parts[parts.length - 2];
          const firstNumber = parseFloat(parts[parts.length - 3]);
          const secondNumber = parseFloat(parts[parts.length - 1]);
          
          let result;
          if (operator === "x") {
            // Case: Y × X%, calculate percentage of a number
            result = (firstNumber * secondNumber) / 100;
          } else if (operator === "÷") {
            // Case: X ÷ Y%, calculate what percentage X is of Y
            result = (firstNumber / secondNumber) * 100;
          } else {
            // For other operators, just convert the last number to percentage
            result = parseFloat(parts[parts.length - 1]) / 100;
          }
          
          // Display the final result immediately
          // Format the result: show integers without decimals, limit decimals to 8 places and remove trailing zeros
          setInput(Number.isInteger(result) ? result.toString() : 
                  result.toFixed(8).replace(/\.?0+$/, ''));
        } else {
          // Single number case
          const number = parseFloat(input);
          setInput((number / 100).toString());
        }
      } catch (error) {
        setInput('Error: ' + error);
        setTimeout(() => setInput(''), 1000);
      }
    /**
     * Handles the equals button click
     * Evaluates the complete expression considering operator precedence
     * Supports multiple operations in sequence
     * Handles errors for invalid expressions and division by zero
     */
    } else if (button.action === "equals") {
      try {
        // Remove any trailing operators
        const cleanInput = input.trim().replace(/[+\-x÷%]\s*$/, '');
        
        // Split the input by operators while keeping the operators
        const parts = cleanInput.split(/\s*([-+x÷%])\s*/);
        
        if (parts.length >= 3) {
          let result = parseFloat(parts[0]);
          
          for (let i = 1; i < parts.length; i += 2) {
            const operator = parts[i];
            const nextNumber = parseFloat(parts[i + 1]);
            
            switch (operator) {
              case '+':
                result += nextNumber;
                break;
              case '-':
                result -= nextNumber;
                break;
              case 'x':
                result *= nextNumber;
                break;
              case '÷':
                if (nextNumber === 0) throw new Error('Division by zero');
                result /= nextNumber;
                break;
              // The % case is handled separately when the % button is pressed
              case '%':
                break;
            }
          }
          
          setInput(Number.isInteger(result) ? result.toString() : result.toFixed(8).replace(/\.?0+$/, ''));
        }
      } catch {  // Generic error handling
        setInput('Error');
        setTimeout(() => setInput(''), 1000);
      }
    } else if (button.action === "number") {
      setInput((prevInput) => prevInput + button.label);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white p-4">
      {/* Container for the calculator */}
      <div className="w-full rounded-3xl p-6 md:p-8 space-y-4">
        {/* Display screen */}
        <div className="flex flex-col items-end justify-end w-full h-32 md:h-40 px-6 py-4 rounded-3xl">
          <div className="text-sm text-gray-400 h-6 overflow-hidden"></div>
          <div className="text-4xl md:text-5xl font-light h-16 md:h-20 overflow-hidden break-all">
            {input || "0"}
          </div>
        </div>

        {/* Buttons grid */}
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((button, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(button)}
              className={`${button.className} w-full h-16 md:h-20 flex items-center justify-center text-2xl rounded-2xl md:rounded-3xl shadow-xl transition-transform transform hover:scale-105 active:scale-95`}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
