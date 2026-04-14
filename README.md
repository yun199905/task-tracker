# Task Tracker (Docker Compose Practice)

這是一個用來練習 Docker Compose 的全端專案。

- Frontend: Angular
- Backend: NestJS + TypeORM
- Database: PostgreSQL
- Orchestration: Docker Compose

## Learning Goals

這個專案主要練習：

- 多容器協作（frontend / backend / db）
- Compose 網路與服務名稱解析
- Volume 與資料持久化
- 常見 container 啟動與連線問題排查

## Project Structure

```text
task-tracker/
├─ compose.yaml
├─ frontend/   # Angular app
└─ backend/    # NestJS API
```

## Features

- 建立任務
- 切換任務完成狀態
- 刪除任務
- 顯示總數、已完成、未完成

## Tech Stack

- Angular 20
- NestJS 11
- TypeORM
- PostgreSQL 16
- Docker / Docker Compose

## Prerequisites

請先安裝：

- Docker Desktop (含 Docker Compose)
- Git

## Quick Start (Recommended)

在專案根目錄執行：

```bash
docker compose up --build
```

啟動後可使用：

- Frontend: http://localhost:4200
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432

停止容器：

```bash
docker compose down
```

如果想同時刪除資料庫 volume（重置資料）：

```bash
docker compose down -v
```

## API Endpoints

- `GET /tasks` 取得任務列表
- `POST /tasks` 新增任務
- `PATCH /tasks/:id/toggle` 切換完成狀態
- `DELETE /tasks/:id` 刪除任務

## Development Without Docker

也可以分開本機啟動：

1. 先啟 PostgreSQL（本機或容器）。
2. 啟動 backend：

```bash
cd backend
npm install
npm start
```

3. 啟動 frontend：

```bash
cd frontend
npm install
npm start
```

## Common Issues

### 1) Port 5432 already allocated

症狀：`Bind for 0.0.0.0:5432 failed: port is already allocated`

可能是已有 PostgreSQL 或舊容器占用該埠。可先停止舊容器，或把 `compose.yaml` 的 db 映射改成其他埠（例如 `5433:5432`）。

### 2) CORS blocked

症狀：前端呼叫 `http://localhost:3000` 被瀏覽器擋下。

確認 backend 有啟用 CORS（目前 `backend/src/main.ts` 已設定 `app.enableCors()`）。

### 3) Frontend container is up but cannot access localhost:4200

請確認 frontend 啟動命令有使用：

```bash
ng serve --host 0.0.0.0 --port 4200
```

## License

For practice only.
