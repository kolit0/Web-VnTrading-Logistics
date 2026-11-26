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
$lang = clean_text((string)($_POST['lang'] ?? 'en'), 5);

if (mb_strlen($fullName) < 2 || !$corporateEmail || mb_strlen($companyName) < 2 || mb_strlen($technicalSpecs) < 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Validation failed']);
    exit;
}

$reference = 'VN-RFQ-' . date('Y') . '-' . random_int(1000, 9999);

$recipientEmail = 'sales@vntrading.us';
$noReplyEmail = 'no-reply@vntrading.us';

if ($recipientEmail !== '') {
    $safeReplyTo = str_replace(["\r", "\n"], '', $corporateEmail);

    // 1. Internal notification to sales@vntrading.us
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
        "From: VN Trading & Logistics <{$noReplyEmail}>",
        "Reply-To: {$safeReplyTo}",
    ];
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    @mail($recipientEmail, $encodedSubject, $body, implode("\r\n", $headers), "-f{$noReplyEmail}");

    // 2. Bilingual confirmation to the user from no-reply@vntrading.us
    if ($lang === 'es') {
        $confirmSubject = "[{$reference}] Confirmación de solicitud recibida — VN Trading and Logistics, LLC";
        $confirmBody = implode("\n", [
            "Estimado/a {$fullName},",
            "",
            "Hemos recibido su solicitud de cotización y nuestro equipo de abastecimiento y logística la está revisando con prioridad.",
            "",
            "Folio de referencia: {$reference}",
            "Empresa / Planta: {$companyName}",
            "Tipo de requerimiento: {$priorityType}",
            "",
            "Si desea agregar información técnica adicional, puede responder a sales@vntrading.us indicando su folio {$reference}.",
            "",
            "Atentamente,",
            "VN Trading and Logistics, LLC",
            "https://vntrading.us",
        ]);
    } else {
        $confirmSubject = "[{$reference}] Request confirmation — VN Trading and Logistics, LLC";
        $confirmBody = implode("\n", [
            "Dear {$fullName},",
            "",
            "We have received your quote request (RFQ) and our sourcing and logistics team is reviewing it with priority.",
            "",
            "Reference ID: {$reference}",
            "Company / Plant: {$companyName}",
            "Request Type: {$priorityType}",
            "",
            "If you need to share additional technical specifications, please write to sales@vntrading.us referencing {$reference}.",
            "",
            "Best regards,",
            "VN Trading and Logistics, LLC",
            "https://vntrading.us",
        ]);
    }

    $confirmHeaders = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        "From: VN Trading & Logistics <{$noReplyEmail}>",
        "Reply-To: {$recipientEmail}",
    ];
    $encodedConfirmSubject = '=?UTF-8?B?' . base64_encode($confirmSubject) . '?=';
    @mail($safeReplyTo, $encodedConfirmSubject, $confirmBody, implode("\r\n", $confirmHeaders), "-f{$noReplyEmail}");
}

echo json_encode([
    'ok' => true,
    'reference' => $reference,
]);
