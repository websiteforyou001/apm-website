<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set headers for AJAX requests
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Function to sanitize input data
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Function to send email
function send_email($to, $subject, $message, $from_name, $from_email) {
    $headers = "From: $from_name <$from_email>\r\n";
    $headers .= "Reply-To: $from_email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    return mail($to, $subject, $message, $headers);
}

// Check if it's a POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        echo json_encode(['success' => false, 'message' => 'Invalid input data']);
        exit;
    }
    
    $form_type = $input['form_type'] ?? '';
    
    switch ($form_type) {
        case 'registration':
            handle_registration($input);
            break;
        case 'booking':
            handle_booking($input);
            break;
        case 'contact':
            handle_contact($input);
            break;
        case 'newsletter':
            handle_newsletter($input);
            break;
        default:
            echo json_encode(['success' => false, 'message' => 'Unknown form type']);
            break;
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}

function handle_registration($data) {
    $full_name = sanitize_input($data['full_name'] ?? '');
    $email = sanitize_input($data['email'] ?? '');
    $phone = sanitize_input($data['phone'] ?? '');
    $dance_experience = sanitize_input($data['dance_experience'] ?? '');
    $why_join = sanitize_input($data['why_join'] ?? '');
    
    // Validation
    if (empty($full_name) || empty($email)) {
        echo json_encode(['success' => false, 'message' => 'Full name and email are required']);
        return;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
        return;
    }
    
    // Prepare email content
    $subject = "New APM Registration - $full_name";
    $message = "
    <html>
    <head>
        <title>New APM Registration</title>
    </head>
    <body>
        <h2>New Registration for Abbayao Pangkat Mananayaw</h2>
        <p><strong>Full Name:</strong> $full_name</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Phone:</strong> $phone</p>
        <p><strong>Dance Experience:</strong> $dance_experience</p>
        <p><strong>Why Join:</strong> $why_join</p>
        <p><strong>Registration Date:</strong> " . date('Y-m-d H:i:s') . "</p>
    </body>
    </html>";
    
    // Send email to APM
            $email_sent = send_email('isuiabbayaopangkatmananayaw@gmail.com', $subject, $message, $full_name, $email);
    
    // Send confirmation email to registrant
    $confirmation_subject = "Welcome to Abbayao Pangkat Mananayaw!";
    $confirmation_message = "
    <html>
    <head>
        <title>Welcome to APM</title>
    </head>
    <body>
        <h2>Thank you for your interest in joining APM!</h2>
        <p>Dear $full_name,</p>
        <p>We have received your registration for Abbayao Pangkat Mananayaw. Our team will review your application and contact you within 2-3 business days.</p>
        <p>In the meantime, feel free to explore our website and learn more about our cultural performances.</p>
        <p>Best regards,<br>APM Team</p>
    </body>
    </html>";
    
    $confirmation_sent = send_email($email, $confirmation_subject, $confirmation_message, 'APM Team', 'isuiabbayaopangkatmananayaw@gmail.com');
    
    if ($email_sent) {
        echo json_encode(['success' => true, 'message' => 'Registration submitted successfully! We will contact you soon.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration submitted but there was an issue sending confirmation. Please contact us directly.']);
    }
}

function handle_booking($data) {
    $org_name = sanitize_input($data['org_name'] ?? '');
    $contact_person = sanitize_input($data['contact_person'] ?? '');
    $email = sanitize_input($data['email'] ?? '');
    $phone = sanitize_input($data['phone'] ?? '');
    $event_date = sanitize_input($data['event_date'] ?? '');
    $event_time = sanitize_input($data['event_time'] ?? '');
    $event_type = sanitize_input($data['event_type'] ?? '');
    $duration = sanitize_input($data['duration'] ?? '');
    $special_requests = sanitize_input($data['special_requests'] ?? '');
    
    // Validation
    if (empty($org_name) || empty($contact_person) || empty($email) || empty($event_date)) {
        echo json_encode(['success' => false, 'message' => 'Organization name, contact person, email, and event date are required']);
        return;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
        return;
    }
    
    // Prepare email content
    $subject = "New Performance Booking Request - $org_name";
    $message = "
    <html>
    <head>
        <title>New Performance Booking Request</title>
    </head>
    <body>
        <h2>New Performance Booking Request</h2>
        <p><strong>Organization:</strong> $org_name</p>
        <p><strong>Contact Person:</strong> $contact_person</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Phone:</strong> $phone</p>
        <p><strong>Event Date:</strong> $event_date</p>
        <p><strong>Event Time:</strong> $event_time</p>
        <p><strong>Event Type:</strong> $event_type</p>
        <p><strong>Duration:</strong> $duration</p>
        <p><strong>Special Requests:</strong> $special_requests</p>
        <p><strong>Request Date:</strong> " . date('Y-m-d H:i:s') . "</p>
    </body>
    </html>";
    
    // Send email to APM
    $email_sent = send_email('isuiabbayaopangkatmananayaw@gmail.com', $subject, $message, $contact_person, $email);
    
    // Send confirmation email to requester
    $confirmation_subject = "Performance Booking Request Received - APM";
    $confirmation_message = "
    <html>
    <head>
        <title>Booking Request Received</title>
    </head>
    <body>
        <h2>Thank you for your performance booking request!</h2>
        <p>Dear $contact_person,</p>
        <p>We have received your request for a performance on $event_date at $event_time. Our team will review your request and contact you within 24-48 hours to discuss details and confirm availability.</p>
        <p>If you have any urgent questions, please contact us at isuiabbayaopangkatmananayaw@gmail.com</p>
        <p>Best regards,<br>APM Team</p>
    </body>
    </html>";
    
    $confirmation_sent = send_email($email, $confirmation_subject, $confirmation_message, 'APM Team', 'isuiabbayaopangkatmananayaw@gmail.com');
    
    if ($email_sent) {
        echo json_encode(['success' => true, 'message' => 'Booking request submitted successfully! We will contact you within 24-48 hours.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Booking request submitted but there was an issue sending confirmation. Please contact us directly.']);
    }
}

function handle_contact($data) {
    $name = sanitize_input($data['name'] ?? '');
    $email = sanitize_input($data['email'] ?? '');
    $subject = sanitize_input($data['subject'] ?? '');
    $message = sanitize_input($data['message'] ?? '');
    
    // Validation
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        echo json_encode(['success' => false, 'message' => 'All fields are required']);
        return;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
        return;
    }
    
    // Prepare email content
    $email_subject = "Contact Form Message: $subject";
    $email_message = "
    <html>
    <head>
        <title>Contact Form Message</title>
    </head>
    <body>
        <h2>New Contact Form Message</h2>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Subject:</strong> $subject</p>
        <p><strong>Message:</strong></p>
        <p>" . nl2br($message) . "</p>
        <p><strong>Date:</strong> " . date('Y-m-d H:i:s') . "</p>
    </body>
    </html>";
    
    // Send email to APM
    $email_sent = send_email('isuiabbayaopangkatmananayaw@gmail.com', $email_subject, $email_message, $name, $email);
    
    if ($email_sent) {
        echo json_encode(['success' => true, 'message' => 'Message sent successfully! We will get back to you soon.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'There was an issue sending your message. Please try again or contact us directly.']);
    }
}

function handle_newsletter($data) {
    $email = sanitize_input($data['email'] ?? '');
    
    // Validation
    if (empty($email)) {
        echo json_encode(['success' => false, 'message' => 'Email is required']);
        return;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
        return;
    }
    
    // In a real application, you would save this to a database
    // For now, we'll just send a confirmation email
    
    $subject = "Newsletter Subscription Confirmed - APM";
    $message = "
    <html>
    <head>
        <title>Newsletter Subscription</title>
    </head>
    <body>
        <h2>Welcome to APM Newsletter!</h2>
        <p>Thank you for subscribing to our newsletter. You will now receive updates about our performances, workshops, and cultural events.</p>
        <p>Best regards,<br>APM Team</p>
    </body>
    </html>";
    
    $email_sent = send_email($email, $subject, $message, 'APM Team', 'isuiabbayaopangkatmananayaw@gmail.com');
    
    if ($email_sent) {
        echo json_encode(['success' => true, 'message' => 'Newsletter subscription successful! Welcome to the APM family.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Subscription successful but there was an issue sending confirmation.']);
    }
}
?> 