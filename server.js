const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req, res) => {
  // Event Loop Demo
  console.log("Start");

  setTimeout(() => {
    console.log("setTimeout");
  }, 0);

  Promise.resolve().then(() => {
    console.log("Promise");
  });

  console.log("End");

  // Routes
  if (req.url === "/") {
    res.end("<h1>Home Page</h1>");
  } else if (req.url === "/about") {
    res.end("<h1>About Page</h1>");
  } else if (req.url === "/file") {
    fs.readFile("data.txt", "utf-8", (err, data) => {
      if (err) {
        res.statusCode = 500;
        return res.end("Error reading file");
      }
      res.end(data);
    });
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
