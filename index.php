<?php
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

if ($uri === '/' || $uri === '/index.php') {
    readfile('index.html');
    exit;
}

$file = ltrim($uri, '/');

if (file_exists($file)) {
    $ext = pathinfo($file, PATHINFO_EXTENSION);
    
    $mimeTypes = [
        'html' => 'text/html',
        'css' => 'text/css',
        'js' => 'application/javascript',
        'php' => 'text/html',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'json' => 'application/json'
    ];
    
    if (isset($mimeTypes[$ext])) {
        header('Content-Type: ' . $mimeTypes[$ext]);
    }
    
    if ($ext === 'php') {
        include $file;
    } else {
        readfile($file);
    }
    exit;
}

header("HTTP/1.0 404 Not Found");
echo "404 - Page non trouvée";
?>
