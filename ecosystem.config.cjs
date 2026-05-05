module.exports = {
  apps: [
    {
      name: "food-backend",
      script: "server.js",
      cwd: "./backend",
      watch: false,
      env: {
        NODE_ENV: "development",
        PORT: 4000
      },
      error_file: "./logs/backend-error.log",
      out_file: "./logs/backend-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    }
  ]
};
