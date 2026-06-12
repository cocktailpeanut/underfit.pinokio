module.exports = {
  daemon: true,
  run: [
    {
      method: "local.set",
      params: {
        port: "{{port}}"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        venv: ".venv",
        env: {
          UNDERFIT_DASHBOARD_HOST: "127.0.0.1",
          UNDERFIT_DASHBOARD_PORT: "{{local.port}}"
        },
        message: "python ../run_server.py",
        on: [{
          event: "/(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    }
  ]
}
