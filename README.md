# Green Step Chicken & Pizza Website

A vibrant, mobile-friendly website for Green Step Chicken & Pizza, a food joint located in Sunyani Fiapre (inside Frimps Oil Filling Station), Ghana.

## 🌟 Features

### Frontend
- **Responsive Design**: Mobile-first approach that looks great on all devices
- **Modern UI**: Warm, appetizing color scheme with red, yellow, and green theme
- **Interactive Menu**: Categorized sections for Pizza, Rice Dishes, Chicken Wings, Noodles, and Drinks
- **Order System**: Dual ordering options - Online form and WhatsApp integration
- **Contact Form**: Easy-to-use contact form with Google Maps integration
- **About Page**: Complete story, mission, and team information
- **Smooth Animations**: Engaging user experience with CSS animations

### Backend
- **PHP + MySQL**: Robust backend for order and contact form processing
- **Database Storage**: Secure storage of orders and contact messages
- **WhatsApp Integration**: Direct WhatsApp ordering with pre-filled messages
- **Form Validation**: Client-side and server-side validation
- **Order Management**: Complete order tracking system

## 📱 Pages

1. **Homepage** (`index.html`)
   - Hero banner with appetizing food images
   - Featured menu items
   - Call-to-action buttons
   - Why choose us section

2. **Menu Page** (`menu.html`)
   - Categorized menu sections
   - Interactive tabs for easy navigation
   - High-quality food images
   - Detailed descriptions and prices

3. **Order Page** (`order.html`)
   - Online order form with real-time total calculation
   - WhatsApp ordering option
   - Delivery time selection
   - Special instructions field

4. **About Page** (`about.html`)
   - Restaurant story and mission
   - Team information
   - Values and commitment to quality
   - Call-to-action sections

5. **Contact Page** (`contact.html`)
   - Contact information cards
   - Embedded Google Maps
   - Contact form
   - Social media links
   - FAQ section
   - Delivery information

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Icons**: Font Awesome 6.0
- **Fonts**: Google Fonts (Poppins)
- **Images**: Unsplash (high-quality food photography)

## 🚀 Installation & Setup

### Prerequisites
- XAMPP, WAMP, or similar local server environment
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Modern web browser

### Step 1: Download and Extract
1. Download the project files
2. Extract to your web server directory (e.g., `htdocs` for XAMPP)

### Step 2: Database Setup
1. Open phpMyAdmin or your MySQL client
2. Create a new database or use existing one
3. Import the `setup_database.sql` file
4. The database will be created with all necessary tables and sample data

### Step 3: Configure Database Connection
1. Open `process_order.php` and `process_contact.php`
2. Update the database configuration:
   ```php
   $host = 'localhost';
   $dbname = 'greenstep_db';
   $username = 'root';
   $password = '';
   ```

### Step 4: Test the Website
1. Start your local server (Apache)
2. Open your browser and navigate to `http://localhost/GS_foods/`
3. Test all functionality including forms and navigation

## 📋 Configuration

### WhatsApp Integration
- Update WhatsApp number in all HTML files: `233598134638`
- Customize pre-filled messages in order and contact pages

### Google Maps
- Replace the placeholder Google Maps embed URL with your actual location
- Update coordinates for Sunyani Fiapre location

### Social Media Links
- Update Facebook and Instagram URLs in the footer sections
- Replace placeholder links with actual social media profiles

### Contact Information
- Verify phone number: `0598134638`
- Update address: "Sunyani Fiapre, Inside Frimps Oil Filling Station"
- Confirm opening hours: "8:00 AM - 10:00 PM"

## 🎨 Customization

### Colors
The website uses CSS custom properties for easy color customization:
```css
:root {
    --primary-red: #e74c3c;
    --primary-yellow: #f39c12;
    --primary-green: #27ae60;
    /* ... more colors */
}
```

### Menu Items
- Edit menu items in `menu.html`
- Update prices and descriptions
- Add/remove menu categories as needed

### Images
- Replace Unsplash image URLs with your own food photography
- Ensure images are optimized for web (recommended: 300x200px for menu items)

## 📊 Database Structure

### Orders Table
- Customer information (name, phone, address)
- Order items (JSON format)
- Total amount and delivery preferences
- Order status tracking

### Contact Messages Table
- Contact form submissions
- Message status tracking
- Timestamp information

### Menu Items Table
- Dynamic menu management
- Category organization
- Availability status

## 🔧 Advanced Features

### Admin Panel (Optional)
- Database includes admin user table
- Default credentials: `admin` / `admin123`
- Can be extended for order management

### Email Notifications
- Contact form email notifications (commented out)
- Configure SMTP settings for production use

### WhatsApp Business API
- Placeholder for WhatsApp Business API integration
- Can be configured for automated notifications

## 📱 Mobile Optimization

- Responsive design for all screen sizes
- Touch-friendly navigation
- Optimized images for mobile loading
- Mobile-first CSS approach

## 🔒 Security Features

- Input sanitization and validation
- SQL injection prevention with prepared statements
- XSS protection
- Form validation (client and server-side)

## 🚀 Deployment

### Local Development
- Use XAMPP/WAMP for local development
- All features work locally

### Production Deployment
1. Upload files to web server
2. Configure database connection for production
3. Set up SSL certificate for secure connections
4. Configure email settings for notifications
5. Update Google Maps API key (if needed)

## 📞 Support

For technical support or customization requests:
- Phone: 0598134638
- WhatsApp: +233 59 813 4638
- Email: info@greenstep.com

## 📄 License

This project is created for Green Step Chicken & Pizza. All rights reserved.

## 🎯 Future Enhancements

- Online payment integration
- Customer account system
- Order tracking for customers
- Loyalty program
- Mobile app development
- Advanced analytics dashboard

---

**Green Step Chicken & Pizza** - Your favorite food joint in Sunyani Fiapre! 🍕🍗

