#!/usr/bin/env bash
set -euo pipefail

npm run build

echo Moving index.html
mv ../cyber-back/cyber_project/static/index.html ../cyber-back/cyber_project/templates/index.html
echo Moved index.html