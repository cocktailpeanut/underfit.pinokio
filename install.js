module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: "git clone https://github.com/dada-bots/underfit app"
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
      method: "shell.run",
      params: {
        path: "app",
        venv: ".venv",
        message: "python -m underfit.cli.setup --backend sa3 --skip-models"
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
    },
    {
      method: "hf.download",
      params: {
        path: "app",
        "_": ["cocktailpeanut/stable-audio-3-medium"],
        "local-dir": "state/models/sa3-medium/arc"
      }
    },
    {
      method: "hf.download",
      params: {
        path: "app",
        "_": ["cocktailpeanut/stable-audio-3-medium-base"],
        "local-dir": "state/models/sa3-medium/base"
      }
    }
  ]
}
