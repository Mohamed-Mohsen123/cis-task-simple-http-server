# cis-task-simple-http-server

This repo demonstrates how to build a simple HTTP server using Node.js core modules. The server includes routes such as `/`, `/about`, and `/file`, utilizes asynchronous file reading, and showcases the behavior of the Node.js event loop (e.g., Promise vs setTimeout).

## Features

- Simple HTTP server built with Node.js core modules.
- Routes:
  - `/`: Home route.
  - `/about`: About page.
  - `/file`: Demonstrates asynchronous file reading.
- Demonstrates event loop behavior with Promises and `setTimeout`.

## Prerequisites

- Node.js installed on your system. You can download it from [Node.js official website](https://nodejs.org/).

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd cis-task-simple-http-server
   ```
3. Install dependencies (if any):
   ```bash
   npm install
   ```

## Usage

1. Start the server:
   ```bash
   node server.js
   ```
2. Open your browser and navigate to:
   - `http://localhost:3000/` for the home route.
   - `http://localhost:3000/about` for the about page.
   - `http://localhost:3000/file` to see file reading in action.
