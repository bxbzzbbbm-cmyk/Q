const http = require("http");

const PORT = process.env.PORT || 5900;

// 4-digit PIN generator
function generatePin() {
  return Math.floor(1000 + Math.random() * 9000);
}

// HTML content using const
const htmlContent = (pin) => `
<!DOCTYPE html>
<html>
<head>
  <title>PIN Generator</title>
</head>
<body style="font-family: Arial; text-align: center; margin-top: 50px;">
  <h1>4-Digit PIN Generator</h1>
  <h2 style="font-size: 40px;">${pin}</h2>
  <button onclick="location.reload()">Generate New PIN</button>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  const pin = generatePin();

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(htmlContent(pin));
});

// IMPORTANT: bind to 0.0.0.0 for cloud
server.listen(PORT, "0.0.0.0", () => {
  console.log("server running on http://127.0.0.1:" + PORT);
});
