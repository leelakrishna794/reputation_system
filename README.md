# Decentralized AI-Based Identity and Reputation System

## Overview
This project is a decentralized identity and reputation system that leverages blockchain technology and biometric intelligence to create a secure, self-sovereign identity solution.

## Architecture
The system is built on a Zero Trust architecture and consists of three main layers:
- **Frontend**: React + Vite (User Interface)
- **Backend**: FastAPI (AI/Biometrics & API)
- **Blockchain**: Ethereum/Polygon (Smart Contracts)

## Security Features
- **3-Factor Biometric Authentication**:
  - **Face**: AI-powered FaceNet recognition with strict similarity thresholds.
  - **Voice**: Content-aware verification (Phrase Matching) with AI noise suppression.
  - **Device**: Cryptographic device-binding (simulating Fingerprint/Hardware Key).
- **External App Integration**:
  - **Public Verification API**: `GET /api/verify/user/{wallet}` for third-party trust checks.
  - **Zero-Knowledge Principle**: Verifies "Real Human" status without exposing raw biometrics.

## Usage for Other Apps
Third-party applications can verify your users by calling the backend API.
A demo can be found at `frontend/public/mock_external_app.html`.

## Tech Stack
- **Frontend**: React, Tailwind CSS, Ethers.js, Web Speech API
- **Backend**: Python (FastAPI), DeepFace, SQLAlchemy (SQLite)
- **Blockchain**: Solidity, Hardhat
- **Reputation**: Dynamic scoring stored in SQLite and anchored by Smart Contracts.

## Setup
1. **Backend**: `pip install -r requirements.txt` and `uvicorn app.main:app --reload`
2. **Frontend**: `npm install` and `npm run dev`
3. **Smart Contracts**: `npx hardhat node` and `npx hardhat run scripts/deploy.js`
