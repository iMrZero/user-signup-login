# Login & Signup Form

A simple login and signup form built with HTML, CSS, and JavaScript. User data is stored in the browser's `localStorage`. The project demonstrates basic form validation, user registration, and login functionality.

## Features

- Responsive login and signup forms
- Client-side validation for name, email, and password
- Password confirmation on signup
- User data stored in `localStorage`
- Redirects to a home page on successful login
- Light and dark mode support via CSS

## File Structure

- [`index.html`](index.html): Main page with login and signup forms
- [`home.html`](home.html): Home page after successful login
- [`style.css`](style.css): Styles for the forms and layout
- [`script.js`](script.js): Handles form logic, validation, and localStorage

## Usage

1. Open [`index.html`](index.html) in your browser.
2. Click "Sign Up" to create a new account. Fill in all fields with valid data:
   - Name: Only letters allowed
   - Email: Must be a valid email address
   - Password: Minimum 8 characters, at least one uppercase, one lowercase, one number, and one special character
   - Confirm Password: Must match the password
3. After signing up, use the login form to sign in with your credentials.
4. On successful login, you will be redirected to [`home.html`](home.html).

## Validation Rules

- **Name:** Only alphabetic characters
- **Email:** Standard email format
- **Password:** At least 8 characters, including uppercase, lowercase, number, and special character

## Notes

- All user data is stored in the browser's `localStorage` and is not secure for production use.
- This project is for educational/demo purposes only.