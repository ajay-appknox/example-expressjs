const app = require('express');
const router = app.Router();
const path = require('path');

router.get('/api/mixed-content/', (req, res) => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Mixed Content Test Page</title>
    <!-- 1. Active Mixed Content: Insecure Stylesheet -->
    <link rel="stylesheet" href="http://example.com/static/style.css">

    <!-- Secure Stylesheet (Should be ignored) -->
    <link rel="stylesheet" href="/static/style.css">
</head>
<body>
    <h1>Mixed Content Test Page</h1>

    <h2>Test Cases</h2>

    <!-- HTML Comments (Should be ignored) -->
    <!-- <img src="http://example.com/static/commented-out.png"> -->

    <!-- 2. Active Mixed Content: Insecure Iframe -->
    <h3>Insecure Iframe (Medium Risk)</h3>
    <iframe src="http://example.com/static/iframe.html"></iframe>

    <!-- 3. Passive Mixed Content: Insecure Image -->
    <h3>Insecure Image (Low Risk)</h3>
    <img src="http://example.com/static/image.png" alt="Insecure Image">

    <!-- 4. Passive Mixed Content: Insecure Audio -->
    <h3>Insecure Audio (Low Risk)</h3>
    <audio controls src="http://example.com/static/audio.mp3"></audio>

    <!-- 5. Passive Mixed Content: Insecure Video -->
    <h3>Insecure Video (Low Risk)</h3>
    <video controls width="250" src="http://example.com/static/video.mp4"></video>

    <!-- 6. Navigation: Insecure Anchor Link -->
    <h3>Insecure Link (Low Risk)</h3>
    <a href="http://example.com/other-page">This is an insecure link</a>

    <!-- 7. Navigation: Insecure Form Action -->
    <h3>Insecure Form (Low Risk)</h3>
    <form action="http://example.com/submit">
        <button type="submit">Submit Insecure Form</button>
    </form>

    <hr>
    <h2>Secure Content (Should NOT be flagged)</h2>

    <!-- Secure Image -->
    <img src="https://via.placeholder.com/150" alt="Secure Image">

    <!-- Protocol-relative URL (should be ignored) -->
    <img src="//via.placeholder.com/150" alt="Protocol-relative Image">

    <!-- Secure Link -->
    <a href="https://example.com">This is a secure link</a>

    <!-- 8. Active Mixed Content: Insecure Script -->
    <script src="http://example.com/static/script.js"></script>

</body>
</html>`;
    res.set('Content-Type', 'text/html');
    res.send(html);
});

router.get('/api/mixed-content/json/', (req, res) => {
    res.json({
        "status": "success",
        "user_avatar": "http://example.com/static/avatar.jpg",
        "profile_url": "http://example.com/user/profile",
        "secure_data_url": "https://api.example.com/otherdata"
    });
});

router.get('/api/mixed-content/css/', (req, res) => {
    const css = `
/* CSS with mixed content */
@import url('http://example.com/fonts/font.css');

body {
    background: url('http://example.com/images/bg.png');
}

.secure-bg {
    background: url('https://example.com/images/secure-bg.png');
}
`;
    res.set('Content-Type', 'text/css');
    res.send(css);
});

router.get('/api/mixed-content/js/', (req, res) => {
    const js = `
// JavaScript with mixed content URLs
const apiUrl = "http://example.com/api/data";
const secureUrl = "https://example.com/api/secure";
fetch("http://example.com/api/insecure");
`;
    res.set('Content-Type', 'application/javascript');
    res.send(js);
});

module.exports = router;
