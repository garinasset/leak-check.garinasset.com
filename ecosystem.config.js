module.exports = {
  apps: [
    {
      name: "leak-check.garinasset.com",
      cwd: __dirname,
      script: "npm",
      args: "start",
      instances: 1,
      exec_mode: "fork",
      watch: false,
      autorestart: true,
      env: {
        NODE_ENV: "production",
        PORT: 8004,
      },
    },
  ],
};
