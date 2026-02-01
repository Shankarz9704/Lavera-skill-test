<?php

$dirs = [
    'storage/app',
    'storage/framework',
    'storage/framework/cache',
    'storage/framework/sessions',
    'storage/framework/views',
    'storage/framework/testing',
    'storage/logs',
    'bootstrap/cache',
];

echo "Checking directories...\n";

foreach ($dirs as $dir) {
    if (!is_dir(__DIR__ . '/' . $dir)) {
        echo "Creating missing directory: $dir\n";
        mkdir(__DIR__ . '/' . $dir, 0777, true);
    } else {
        echo "Directory exists: $dir\n";
    }
}

// Test writing
$testFile = __DIR__ . '/storage/framework/sessions/test_write';
if (file_put_contents($testFile, 'test')) {
    echo "SUCCESS: Write test to sessions directory passed.\n";
    unlink($testFile);
} else {
    echo "ERROR: Failed to write to sessions directory!\n";
}

echo "Done.\n";
