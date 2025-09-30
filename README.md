# Contact Form with JavaScript Validation

A modern, responsive contact form with comprehensive client-side validation built using HTML, CSS, and JavaScript.

## 📁 Files Created

- `index.html` - Main contact form page
- `styles.css` - CSS styling for the form
- `script.js` - JavaScript validation logic
- `test.html` - Test page with validation examples
- `README.md` - This documentation file

## 🚀 Features Implemented

### ✅ Core Requirements
- HTML form with Name, Email, Message, and Submit fields
- CSS styling for clarity and visual appeal
- JavaScript validation for non-empty inputs
- Valid email format validation using regex
- Error messages displayed below inputs
- Form submission prevention when validation fails
- Success message on valid submission

### ✅ Advanced Features
- **Real-time validation** - Validates fields when user clicks outside (blur event)
- **Visual feedback** - Color-coded borders (red for errors, green for valid)
- **Enhanced email validation** - Handles edge cases like multiple @ symbols, consecutive dots, spaces
- **Special character validation** - Prevents potentially harmful characters
- **Length validation** - Minimum and maximum length requirements
- **Responsive design** - Works on desktop and mobile devices
- **Smooth animations** - Error messages and success notifications with CSS animations
- **Auto-reset** - Form resets automatically after successful submission

## 🧪 Validation Rules

### Name Field
- Required (cannot be empty)
- Minimum 2 characters
- Only letters and spaces allowed
- Trims whitespace

### Email Field
- Required (cannot be empty)
- Must match valid email format using regex
- Cannot contain multiple @ symbols
- Cannot contain consecutive dots
- Cannot contain spaces
- Must have valid domain with TLD

### Message Field
- Required (cannot be empty)
- Minimum 10 characters
- Maximum 1000 characters
- Trims whitespace

## 🎨 Design Features

- **Modern gradient background** with glass-morphism effect
- **Smooth transitions** and hover effects
- **Accessible color contrast** for error and success states
- **Mobile-responsive** layout
- **Professional typography** using system fonts
- **Visual feedback** with shake animation for errors

## 🔧 How to Use

1. Open `index.html` in your browser to see the main contact form
2. Open `test.html` to see comprehensive test cases and examples
3. Try various invalid inputs to test validation
4. Fill out valid information to see success message

## 🧪 Testing Edge Cases

The form handles these edge cases:

### Empty Inputs
- All fields empty → Shows "required" errors

### Name Validation
- Single character → "Name must be at least 2 characters long"
- Numbers/special chars → "Name can only contain letters and spaces"

### Email Validation
- No @ symbol → "Please enter a valid email address"
- Multiple @ symbols → "Email cannot contain multiple @ symbols"
- Consecutive dots → "Email cannot contain consecutive dots"
- Spaces → "Email cannot contain spaces"
- No TLD → "Email must have a valid domain"

### Message Validation
- Too short → "Message must be at least 10 characters long"
- Too long → "Message must be less than 1000 characters"

## 🛠️ Technical Implementation

### JavaScript Features
- **Modular validation functions** for each field type
- **Event-driven validation** with blur and input events
- **Error state management** with visual feedback
- **Form submission handling** with preventDefault()
- **Success state management** with auto-reset functionality

### CSS Features
- **Flexbox layout** for responsive design
- **CSS Grid** for form organization
- **CSS animations** for user feedback
- **Media queries** for mobile responsiveness
- **CSS custom properties** for consistent theming

### HTML Features
- **Semantic HTML5** structure
- **Accessible form labels** and ARIA attributes
- **Proper input types** for better UX
- **Clean, maintainable markup**

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📱 Responsive Design

The form adapts to different screen sizes:
- **Desktop**: Full-width form with generous spacing
- **Tablet**: Adjusted padding and font sizes
- **Mobile**: Stacked layout with touch-friendly inputs

## 🎯 Learning Outcomes

This project demonstrates:
- **Form handling** and validation techniques
- **Regular expressions** for email validation
- **Event handling** in JavaScript
- **CSS animations** and transitions
- **Responsive web design**
- **User experience** best practices
- **Error handling** and user feedback
- **Modern JavaScript** ES6+ features

## 🚀 Future Enhancements

Potential improvements:
- Server-side validation integration
- File upload functionality
- CAPTCHA integration
- Form data persistence
- Email sending functionality
- Multi-step form wizard
- Accessibility improvements (ARIA labels)
- Internationalization support

---

**Built with ❤️ using HTML, CSS, and JavaScript**
