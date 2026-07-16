# Underfit

1-click Pinokio launcher for [Underfit](https://github.com/dada-bots/underfit) — a dashboard for creating custom LoRA fine-tunes of Stable Audio 3.

## What It Does

Underfit lets you train LoRA adapters on top of Stable Audio 3, an audio generation model. You can encode audio datasets, run multiple training jobs simultaneously, and generate adapted models that preserve the base model's style while learning your custom audio.

## System Requirements

| Component | Requirement |
|-----------|-------------|
| OS | Apple Silicon macOS (MLX), or Linux/Windows |
| GPU | Apple Silicon GPU, or NVIDIA; 16GB VRAM ideal, **8GB minimum** |
| Disk | ~17GB (SA3-medium model pack) |
| Account | None required |

## Low VRAM (8GB GPUs)

The defaults are already tuned for low VRAM (batch size 1, fp16 mixed precision). When creating a training run in the dashboard, use:
- Low rank adapter (e.g. rank 4–8)
- Small latent crop size
- Batch size 1

## How to Use

1. Click **Install** — clones the repo, installs dependencies, downloads SA3-medium (~17GB)
2. Click **Start** — launches the dashboard at `http://localhost:<port>`
3. In the dashboard:
   - Upload an audio folder to create a dataset
   - Configure and launch a fine-tuning job
   - Monitor training via loss curves and generated demos

On Apple Silicon, Install also creates the separate MLX environment required
for dataset encoding and training, including the audio decoder used for WAV
files. If an older installation shows **Repair MLX Setup**, click it once, then
restart the dashboard.

## API

The dashboard provides a REST API at `http://localhost:<port>`:

### Check server status
**JavaScript**
```javascript
const res = await fetch('http://localhost:8787/api/status')
const data = await res.json()
```

**Python**
```python
import requests
res = requests.get('http://localhost:8787/api/status')
print(res.json())
```

**Curl**
```bash
curl http://localhost:8787/api/status
```

### List available models
**JavaScript**
```javascript
const res = await fetch('http://localhost:8787/api/models')
const data = await res.json()
```

**Python**
```python
res = requests.get('http://localhost:8787/api/models')
print(res.json())
```

**Curl**
```bash
curl http://localhost:8787/api/models
```

> Note: The port is dynamically assigned at launch. Check the Pinokio terminal for the actual port.
