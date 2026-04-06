# Random Password Generator

A modern, user-friendly web application for generating strong and secure random passwords. Built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Password Generation**
- Generate random passwords with customizable length (1-50 characters)
- Real-time password generation with a single click

🔤 **Character Type Selection**
- **Uppercase Letters** (ABC) - A-Z
- **Lowercase Letters** (abc) - a-z
- **Numbers** (123) - 0-9
- **Special Characters** (&#$) - !@#$%^&*()_+-={}[]|:;<>?,./

💪 **Password Strength Indicator**
- Visual feedback showing password strength levels:
  - **Very Strong** (12+ characters) - Blue
  - **Strong** (10-11 characters) - Green
  - **Good** (8-9 characters) - Orange
  - **Weak** (5-7 characters) - Red
  - **Very Weak** (1-4 characters) - Red

🎛️ **Interactive Slider**
- Adjust password length from 1 to 50 characters
- Real-time length display

📋 **Copy to Clipboard**
- One-click button to copy generated password
- Quick and easy password sharing

📱 **Responsive Design**
- Works seamlessly on desktop, tablet, and mobile devices
- Optimized user experience across all screen sizes

## File Structure

```
Random Password Generator/
├── index.html              # Main HTML structure
├── CSS/
│   ├── style.css          # Main styling and layout
│   ├── effect.css         # Animations and visual effects
│   └── responsive.css     # Mobile responsive styles
├── JavaScript/
│   └── script.js          # Core functionality and logic
└── README.md              # This file
```

## How to Use

1. **Open the Application**
   - Open `index.html` in your web browser

2. **Select Character Types**
   - By default, Uppercase, Lowercase, and Numbers are selected
   - Toggle Special Characters if needed
   - At least one character type must be selected

3. **Adjust Password Length**
   - Use the slider to set desired password length (1-50)
   - Current length is displayed next to the slider

4. **Generate Password**
   - Click the "Generate Password" button
   - Your new password will appear in the display box
   - Password strength indicator updates automatically

5. **Copy Password**
   - Click the "Copy" button to copy the password to clipboard
   - Use it wherever you need a strong password

## Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling, animations, and responsive design
- **Vanilla JavaScript** - Password generation logic and interactivity

## Features Breakdown

### JavaScript (`script.js`)
- `Password` class - Handles password generation logic
- `showPasswordRangeStatus()` - Updates password strength indicator
- `takePasswordRange()` - Main function triggered by Generate button
- Pre-defined character pools for different combinations

### CSS Files
- `style.css` - Main styling, layout, and component design
- `effect.css` - Animations, transitions, and visual effects
- `responsive.css` - Media queries for mobile/tablet optimization

### HTML (`index.html`)
- Navigation header with Home, About, Contact links
- Main password generation interface
- Range slider for length adjustment
- Checkboxes for character type selection
- Copy button for easy password sharing
- Footer with project information and social links

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- CSS3 Flexbox and Grid
- HTML5 Semantic Elements

Tested on:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Customization

You can easily customize:
- **Password length limits** - Edit `min` and `max` attributes in the range input
- **Character pools** - Modify the predefined strings in `script.js`
- **Color scheme** - Update CSS variables and colors in `style.css`
- **Strength thresholds** - Adjust the conditions in `showPasswordRangeStatus()`

## Security Note

This password generator creates random passwords locally in your browser. No passwords are stored or transmitted to any server. Your generated passwords are only visible to you.

## Author

Created as a web development project combining HTML, CSS, and JavaScript.

## License

This project is open source and available for personal and educational use.

---

**Enjoy generating secure passwords!** 🔐
