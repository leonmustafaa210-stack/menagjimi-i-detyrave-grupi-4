<?php
declare(strict_types=1);

$route = $_GET['route'] ?? '';
if (!is_string($route)) {
  http_response_code(400);
  header('Content-Type: application/json; charset=utf-8');
  echo '{"error":"Adresa API nuk është e vlefshme."}';
  exit;
}

$route = trim($route, '/');
$_SERVER['REQUEST_URI'] = '/api' . ($route === '' ? '' : '/' . $route);
require dirname(__DIR__) . DIRECTORY_SEPARATOR . 'app.php';
