<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "fabcookies";

$conn = mysqli_connect($host, $user, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO contacts (name, email, message) 
VALUES ('$name', '$email', '$message')";

if (mysqli_query($conn, $sql)) {
    echo "<script>
        alert('Message sent! Thank you 🍪');
        window.location.href = 'contact.html';
    </script>";
} else {
    echo "Error: " . mysqli_error($conn);
}

mysqli_close($conn);
?>