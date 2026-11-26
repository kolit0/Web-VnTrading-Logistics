<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Honeypot anti-spam check
$honeypot = trim((string)($_POST['company_website'] ?? ''));
if ($honeypot !== '') {
    http_response_code(200);
    echo json_encode(['ok' => true, 'reference' => 'VN-RFQ-' . date('Y') . '-0000']);
    exit;
}

function clean_text(string $value, int $maxLen = 500): string {
    $value = strip_tags($value);
    $value = preg_replace('/[\r\n]+/', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLen);
}

$priorityType = clean_text((string)($_POST['priorityType'] ?? 'downtime'), 40);
$fullName = clean_text((string)($_POST['fullName'] ?? ''), 140);
$corporateEmail = filter_var(trim((string)($_POST['corporateEmail'] ?? '')), FILTER_VALIDATE_EMAIL);
$companyName = clean_text((string)($_POST['companyName'] ?? ''), 160);
$technicalSpecs = mb_substr(trim(strip_tags((string)($_POST['technicalSpecs'] ?? ''))), 0, 2000);
$lang = clean_text((string)($_POST['lang'] ?? 'es'), 5);

if (mb_strlen($fullName) < 2 || !$corporateEmail || mb_strlen($companyName) < 2 || mb_strlen($technicalSpecs) < 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Validation failed']);
    exit;
}

$reference = 'VN-RFQ-' . date('Y') . '-' . random_int(1000, 9999);

// Configure your corporate recipient email address in cPanel before enabling mail delivery:
$recipientEmail = '';

if ($recipientEmail !== '') {
    $safeReplyTo = str_replace(["\r", "\n"], '', $corporateEmail);
    $subject = "[{$reference}] New RFQ ({$priorityType}) — {$companyName}";
    $body = implode("\n", [
        "Reference: {$reference}",
        "Language: {$lang}",
        "Priority: {$priorityType}",
        "Contact: {$fullName}",
        "Email: {$safeReplyTo}",
        "Company / Plant: {$companyName}",
        "---",
        "Technical Specifications:",
        $technicalSpecs,
    ]);
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'vntradinglogistics.com'),
        "Reply-To: {$safeReplyTo}",
    ];
    @mail($recipientEmail, $subject, $body, implode("\r\n", $headers));
}

echo json_encode([
    'ok' => true,
    'reference' => $reference,
]);
