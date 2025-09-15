# Hub Geral - Web Application

A modern, responsive web application featuring a login page and a hub dashboard with a clean, professional design.

## Features

### Login Page
- Clean, modern login interface
- Form validation
- Smooth animations and transitions
- Responsive design for all devices
- Session management (localStorage)

### Hub Dashboard
- Four main sections: Compras, Produção, Comercial, and Custos
- Interactive cards with hover effects
- Professional blue color scheme
- Logout functionality
- Keyboard navigation support (ESC to logout)

## Files Structure

```
Hub/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use

1. **Open the application**: Simply open `index.html` in any modern web browser
2. **Login**: Enter any username and password (demo mode)
3. **Navigate**: Click on any card to access different sections
4. **Logout**: Click the "Sair" button or press ESC key

## Technical Details

### Technologies Used
- HTML5
- CSS3 (with Flexbox and Grid)
- Vanilla JavaScript
- Font Awesome Icons
- Responsive Design

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Features Implemented
- ✅ Responsive design
- ✅ Modern UI/UX
- ✅ Smooth animations
- ✅ Form validation
- ✅ Session management
- ✅ Keyboard navigation
- ✅ Hover effects
- ✅ Mobile-friendly

## Customization

### Colors
The application uses a blue color scheme. You can modify the colors in `styles.css`:
- Primary blue: `#1e3a8a`
- Secondary blue: `#3b82f6`
- Background gradient: `#667eea` to `#764ba2`

### Adding New Sections
To add new sections to the hub:
1. Add a new card in the HTML
2. Update the JavaScript section names
3. Add corresponding icons from Font Awesome

### Authentication
Currently, the app uses a simple demo authentication. To implement real authentication:
1. Replace the login validation in `script.js`
2. Add API calls to your backend
3. Implement proper session management

## Development

To modify the application:
1. Edit `index.html` for structure changes
2. Modify `styles.css` for styling updates
3. Update `script.js` for functionality changes

## License

This project is open source and available under the MIT License.
