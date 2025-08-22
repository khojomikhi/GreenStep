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
        $required_fields = ['name', 'phone', 'address'];
        foreach ($required_fields as $field) {
            if (empty($_POST[$field])) {
                throw new Exception("Field '$field' is required.");
            }
        }

        // Sanitize input data
        $name = htmlspecialchars(trim($_POST['name']));
        $phone = htmlspecialchars(trim($_POST['phone']));
        $address = htmlspecialchars(trim($_POST['address']));
        $special_instructions = htmlspecialchars(trim($_POST['special_instructions'] ?? ''));
        $delivery_time = htmlspecialchars(trim($_POST['delivery_time'] ?? 'asap'));

        // Process order items
        $items = $_POST['items'] ?? [];
        $quantities = $_POST['quantities'] ?? [];
        
        $order_items = [];
        $total_amount = 0;

        for ($i = 0; $i < count($items); $i++) {
            if (!empty($items[$i]) && isset($quantities[$i]) && $quantities[$i] > 0) {
                $order_items[] = [
                    'item' => $items[$i],
                    'quantity' => (int)$quantities[$i]
                ];
                
                // Calculate total (extract price from item string)
                $price_match = [];
                if (preg_match('/₵(\d+)/', $items[$i], $price_match)) {
                    $price = (int)$price_match[1];
                    $total_amount += $price * (int)$quantities[$i];
                }
            }
        }

        if (empty($order_items)) {
            throw new Exception("Please select at least one item.");
        }

        // Insert order into database
        $stmt = $pdo->prepare("
            INSERT INTO orders (customer_name, phone, address, order_items, total_amount, special_instructions, delivery_time, order_date, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), 'pending')
        ");

        $order_items_json = json_encode($order_items);
        
        $stmt->execute([
            $name,
            $phone,
            $address,
            $order_items_json,
            $total_amount,
            $special_instructions,
            $delivery_time
        ]);

        $order_id = $pdo->lastInsertId();

        // Send WhatsApp notification (optional)
        sendWhatsAppNotification($order_id, $name, $phone, $order_items, $total_amount);

        // Return success response
        $response = [
            'success' => true,
            'message' => 'Order submitted successfully!',
            'order_id' => $order_id,
            'total_amount' => $total_amount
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
    // Redirect to order page if accessed directly
    header('Location: order.html');
    exit();
}

function sendWhatsAppNotification($order_id, $name, $phone, $order_items, $total_amount) {
    // WhatsApp Business API integration (optional)
    // This is a placeholder for WhatsApp notification functionality
    
    $message = "🆕 New Order #$order_id\n";
    $message .= "Customer: $name\n";
    $message .= "Phone: $phone\n";
    $message .= "Total: ₵$total_amount\n\n";
    $message .= "Items:\n";
    
    foreach ($order_items as $item) {
        $message .= "• {$item['item']} x{$item['quantity']}\n";
    }
    
    // You can integrate with WhatsApp Business API here
    // For now, we'll just log the message
    error_log("WhatsApp Notification: " . $message);
    
    // Example WhatsApp API call (uncomment and configure if needed)
    /*
    $whatsapp_api_url = "https://api.whatsapp.com/send";
    $whatsapp_phone = "233598134638";
    $encoded_message = urlencode($message);
    
    $whatsapp_url = "$whatsapp_api_url?phone=$whatsapp_phone&text=$encoded_message";
    
    // Send notification
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $whatsapp_url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    $result = curl_exec($ch);
    curl_close($ch);
    */
}
?>

