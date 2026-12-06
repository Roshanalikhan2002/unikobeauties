<?php
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'POST only']);
  exit;
}
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid order']);
  exit;
}
$fields = isset($data['fields']) && is_array($data['fields']) ? $data['fields'] : [];
$email = trim((string)($fields['email'] ?? ''));
$name = trim((string)($fields['name'] ?? ''));
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Name and a valid email are required.']);
  exit;
}
$orderNo = preg_replace('/[^A-Za-z0-9]/', '', (string)($data['orderNo'] ?? 'UB'));
$subject = trim((string)($data['subject'] ?? 'Uniko Beauties order'));
$lines = "Order / message: $orderNo\n";
foreach ($fields as $key => $value) {
  $clean = str_replace(["\r", "\n"], [' ', ' '], trim((string)$value));
  if ($key === 'order_details') {
    $lines .= "\n" . trim((string)$value) . "\n";
  } else {
    $lines .= ucfirst(str_replace('_', ' ', $key)) . ": $clean\n";
  }
}
$to = 'unikobeauties@gmail.com';
$headers = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: Uniko Beauties <unikobeauties@gmail.com>\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$mailed = @mail($to, $subject, $lines, $headers);
$dir = __DIR__ . '/orders';
if (!is_dir($dir)) {
  mkdir($dir, 0755, true);
}
$csv = $dir . '/orders.csv';
$newFile = !file_exists($csv);
$fp = fopen($csv, 'ab');
if ($fp) {
  if ($newFile) {
    fputcsv($fp, ['time', 'number', 'name', 'email', 'phone', 'details']);
  }
  fputcsv($fp, [
    date('c'),
    $orderNo,
    $name,
    $email,
    (string)($fields['phone'] ?? ''),
    (string)($fields['order_details'] ?? $fields['message'] ?? '')
  ]);
  fclose($fp);
}
echo json_encode(['ok' => true, 'order' => $orderNo, 'mailed' => (bool)$mailed]);
