module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "uv sync --inexact"
      }
    },
    {
      when: "{{platform === 'darwin' && arch === 'arm64'}}",
      method: "shell.run",
      params: {
        path: "stable-audio-3/optimized/mlx",
        message: [
          "./install.sh -y",
          "uv pip install --python .venv/bin/python soundfile"
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          path: "app",
          venv: ".venv",
          flashattention: true
        }
      }
    }
  ]
}
