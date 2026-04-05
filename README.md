# Backend API

Node.js Express Backend API with TypeScript, built with a NestJS-like folder structure.

## Overview

This is a minimal Express.js backend server with:
- **Health Check API** - Monitor server status and uptime
- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Full type safety
- **Bun** - Modern JavaScript runtime with built-in TypeScript support
- **NestJS-like Structure** - Clean and scalable folder organization

## API Endpoints

### Health Check
- **GET** `/health` - Server health status
  - Response:
    ```json
    {
      "status": "ok",
      "timestamp": "2026-04-05T19:00:00.000Z",
      "uptime": 123.456,
      "environment": "development"
    }
    ```

## Getting Started

### Prerequisites

- Bun >= 1.0

### Installation

```bash
bun install
```

### Development

```bash
bun run dev
```

### Build

```bash
bun run build
```

### Production

```bash
bun start
```

## Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

## Scripts

- `bun run dev` - Start development server with Bun (native TypeScript support)
- `bun run build` - Build TypeScript to JavaScript
- `bun run watch` - Watch for TypeScript changes
- `bun start` - Run compiled application
- `bun run lint` - Run ESLint

## Project Features

- Express.js for HTTP server
- TypeScript for type safety
- ESLint for code quality
- NestJS-like modular architecture
- Environment variable management with dotenv
