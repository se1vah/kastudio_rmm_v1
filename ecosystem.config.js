module.exports = {
  apps: [
    {
      name: "kastudio-rmm",
      cwd: "/home/siva/web_sites/kastudio_rmm_v1",
      script: "npm",
      args: "start",
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};