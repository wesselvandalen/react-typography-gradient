# React-typography-gradient

Always wanted those smooth Apple gradient texts, but not the frustration of CSS? React-typography-gradient is a library for React, which allows you to create clean, light-weight and easy-to-use React code.

## Installation

```bash
npm install react-typography-gradient
```

## Usage

Import the function you wish to use from the [functions](#functions) section, and use like so:

```jsx
// Import the function.
import createGradient from "react-typography-gradient";

// Creates a purple-blue ish gradient for your text element.
const purple_blue = createGradient(["#e022f5", "#3cc1ff", "#2278db"]);

// Use it as a style attribute.
<h3 style={purple_blue} >React-typography-gradient</h3>
```

Result:

<img src="./assets/rtg-text.png" alt="A text that says React-typography-gradient in a purple-pink-orange gradient style." style="border-radius: 12px; max-width: 720px;" />

## Functions

### createGradient(colors: string[])
  Returns you a gradient for your text, depending on the colors in the parameter. Parameter colors supports <a href="https://www.color-hex.com/">hex</a>, <a href="https://en.wikipedia.org/wiki/RGB_color_model">rgb</a>, <a href="https://www.w3schools.com/html/html_colors_hsl.asp">HSL/HSLA</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hwb">HWB</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/lch">LCH and LAB</a>.

```jsx 
const purple_blue = createGradient(["#e022f5", "rgb(60 193 255)", "hsl(300, 100%, 50%, .3)", "lab(50 80 30)"]);
```



## Source code

See <a href="https://github.com/wesselvandalen/react-typography-gradient">https://github.com/wesselvandalen/react-typography-gradient</a>