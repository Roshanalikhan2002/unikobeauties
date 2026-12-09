<?php
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'POST only']);
  exit;
}
$data = [];
if (!empty($_POST['payload'])) {
  $data = json_decode((string)$_POST['payload'], true);
} else {
  $data = json_decode((string)file_get_contents('php://input'), true);
}
if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid order']);
  exit;
}
$fields = isset($data['fields']) && is_array($data['fields']) ? $data['fields'] : [];
$email = trim((string)($fields['email'] ?? ''));
$name = trim((string)($fields['name'] ?? ''));
if ($name === '') {
  $name = $email;
}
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
$from = 'Uniko Beauties <unikobeauties@gmail.com>';
$slipPath = '';
$slipName = '';
$slipMime = '';
if (!empty($_FILES['slip']['tmp_name']) && is_uploaded_file($_FILES['slip']['tmp_name'])) {
  if ((int)$_FILES['slip']['size'] <= 8 * 1024 * 1024) {
    $slipPath = $_FILES['slip']['tmp_name'];
    $slipName = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)$_FILES['slip']['name']);
    $finfo = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : false;
    $slipMime = $finfo ? (string)finfo_file($finfo, $slipPath) : (string)$_FILES['slip']['type'];
    if ($finfo) {
      finfo_close($finfo);
    }
    $okMime = preg_match('#^(image/(jpeg|png|webp|gif|heic|heif|bmp)|application/pdf)$#i', $slipMime);
    if (!$okMime) {
      $slipPath = '';
    }
  }
}
if ($slipPath !== '') {
  $boundary = 'uniko_' . bin2hex(random_bytes(12));
  $encoded = chunk_split(base64_encode((string)file_get_contents($slipPath)));
  $isImage = (bool)preg_match('#^image/#i', $slipMime);
  $html = '<pre style="font-family:sans-serif;white-space:pre-wrap">' . htmlspecialchars($lines, ENT_QUOTES, 'UTF-8') . '</pre>';
  if ($isImage) {
    $html .= '<p><img src="cid:uniko-slip" alt="Payment slip" style="max-width:640px;width:100%;height:auto;border:1px solid #ddd"></p>';
  }
  $body = "--$boundary\r\nContent-Type: multipart/alternative; boundary=alt_$boundary\r\n\r\n";
  $body .= "--alt_$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$lines\r\n";
  $body .= "--alt_$boundary\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n$html\r\n";
  $body .= "--alt_$boundary--\r\n";
  $disp = $isImage ? "inline" : "attachment";
  $cid = $isImage ? "\r\nContent-ID: <uniko-slip>" : "";
  $body .= "--$boundary\r\nContent-Type: $slipMime; name=\"$slipName\"\r\nContent-Transfer-Encoding: base64$cid\r\nContent-Disposition: $disp; filename=\"$slipName\"\r\n\r\n$encoded\r\n--$boundary--";
  $headers = "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=$boundary\r\nFrom: $from\r\nReply-To: $email\r\n";
  $mailed = @mail($to, $subject, $body, $headers);
} else {
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nFrom: $from\r\nReply-To: $email\r\n";
  $mailed = @mail($to, $subject, $lines, $headers);
}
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
