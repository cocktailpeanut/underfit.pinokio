module.exports = {
  version: "7.0",
  title: "Underfit",
  description: "LoRA fine-tuning dashboard for Stable Audio 3",
  icon: "icon.png",
  menu: async (kernel, info) => {
    let appInstalled = info.exists("app/.venv")
    let mlxInstalled = kernel.platform !== "darwin"
      || kernel.arch !== "arm64"
      || info.exists("stable-audio-3/optimized/mlx/.venv/bin/python")
    let installed = appInstalled && mlxInstalled
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js"),
    }
    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (installed) {
      if (running.start) {
        let local = info.local("start.js")
        if (local && local.url) {
          return [{
            default: true,
            icon: "fa-solid fa-rocket",
            text: "Open Dashboard",
            href: local.url,
          }, {
            icon: "fa-solid fa-terminal",
            text: "Terminal",
            href: "start.js",
          }]
        } else {
          return [{
            default: true,
            icon: "fa-solid fa-terminal",
            text: "Starting",
            href: "start.js",
          }]
        }
      } else if (running.update) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Resetting",
          href: "reset.js",
        }]
      } else {
        return [{
          default: true,
          icon: "fa-solid fa-power-off",
          text: "Start",
          href: "start.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Update",
          href: "update.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Install",
          href: "install.js",
        }, {
          icon: "fa-regular fa-circle-xmark",
          text: "<div><strong>Reset</strong><div>Removes the app folder and all downloaded models</div></div>",
          href: "reset.js",
          confirm: "Are you sure you wish to reset? This will delete the app folder and all downloaded models."
        }]
      }
    } else {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: appInstalled ? "Repair MLX Setup" : "Install",
        href: "install.js",
      }]
    }
  }
}
