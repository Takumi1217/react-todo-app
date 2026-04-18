# Node.js の公式イメージ（軽量版）
FROM node:20-slim

# 作業ディレクトリを設定
WORKDIR /app

# ポート5173
EXPOSE 5173