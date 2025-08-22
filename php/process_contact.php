<?php
// Database configuration
$host = 'localhost';
$dbname = 'greenstep_db';
$username = 'root';
$password = '';

// Create database connection
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Validate required fields
        $required_fields = ['name', 'phone', 'message'];
        foreach ($required_fields as $field) {
            if (empty($_POST[$field])) {
                throw new Exception("Field '$field' is required.");
            }
        }

        // Sanitize input data
        $name = htmlspecialchars(trim($_POST['name']));
        $email = htmlspecialchars(trim($_POST['email'] ?? ''));
        $phone = htmlspecialchars(trim($_POST['phone']));
        $subject = htmlspecialchars(trim($_POST['subject'] ?? 'General Inquiry'));
        $message = htmlspecialchars(trim($_POST['message']));

        // Validate email if provided
        if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new Exception("Please provide a valid email address.");
        }

        // Insert contact message into database
        $stmt = $pdo->prepare("
            INSERT INTO contact_messages (name, email, phone, subject, message, created_at, status)
            VALUES (?, ?, ?, ?, ?, NOW(), 'unread')
        ");

        $stmt->execute([
            $name,
            $email,
            $phone,
            $subject,
            $message
        ]);

        $message_id = $pdo->lastInsertId();

        // Send email notification (optional)
        if (!empty($email)) {
            sendEmailNotification($name, $email, $subject, $message);
        }

        // Send WhatsApp notification (optional)
        sendWhatsAppNotification($name, $phone, $subject, $message);

        // Return success response
        $response = [
            'success' => true,
            'message' => 'Message sent successfully! We will get back to you soon.',
            'message_id' => $message_id
        ];

        header('Content-Type: application/json');
        echo json_encode($response);

    } catch (Exception $e) {
        $response = [
            'success' => false,
            'message' => $e->getMessage()
        ];

        header('Content-Type: application/json');
        echo json_encode($response);
    }
} else {
    // Redirect to contact page if accessed directly
    header('Location: contact.html');
    exit();
}

function sendEmailNotification($name, $email, $subject, $message) {
    // Email notification functionality (optional)
    // This is a placeholder for email notification
    
    $to = "info@greenstep.com"; // Replace with actual email
    $email_subject = "New Contact Message: $subject";
    
    $email_body = "You have received a new contact message:\n\n";
    $email_body .= "Name: $name\n";
    $email_body .= "Email: $email\n";
    $email_body .= "Subject: $subject\n";
    $email_body .= "Message:\n$message\n";
    
    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    // Uncomment to enable email sending
    // mail($to, $email_subject, $email_body, $headers);
    
    // Log the email for debugging
    error_log("Email Notification: " . $email_body);
}

function sendWhatsAppNotification($name, $phone, $subject, $message) {
    // WhatsApp notification for contact messages
    $whatsapp_message = "📧 New Contact Message\n";
    $whatsapp_message .= "From: $name\n";
    $whatsapp_message .= "Phone: $phone\n";
    $whatsapp_message .= "Subject: $subject\n\n";
    $whatsapp_message .= "Message:\n$message";
    
    // Log the WhatsApp message
    error_log("WhatsApp Contact Notification: " . $whatsapp_message);
    
    // You can integrate with WhatsApp Business API here
    // Example implementation (uncomment and configure if needed):
    /*
    $whatsapp_api_url = "https://api.whatsapp.com/send";
    $whatsapp_phone = "233598134638";
    $encoded_message = urlencode($whatsapp_message);
    
    $whatsapp_url = "$whatsapp_api_url?phone=$whatsapp_phone&text=$encoded_message";
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $whatsapp_url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    $result = curl_exec($ch);
    curl_close($ch);
    */
}
?>

