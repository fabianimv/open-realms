#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
RUST_DIR="$ROOT_DIR/rust/reinos-engine"
OUT_IOS="$ROOT_DIR/modules/reinos-rust/ios/lib/ios"
OUT_SIM="$ROOT_DIR/modules/reinos-rust/ios/lib/sim"

if ! command -v cargo >/dev/null 2>&1; then
  export PATH="$HOME/.cargo/bin:$PATH"
fi

if ! command -v cargo >/dev/null 2>&1; then
  echo "[build-rust-ios] Installing Rust toolchain via rustup..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal
  export PATH="$HOME/.cargo/bin:$PATH"
fi

rustup target add aarch64-apple-ios aarch64-apple-ios-sim

mkdir -p "$OUT_IOS" "$OUT_SIM"
cd "$RUST_DIR"

echo "[build-rust-ios] Building aarch64-apple-ios (release)..."
cargo build --release --target aarch64-apple-ios
cp target/aarch64-apple-ios/release/libreinos_engine.a "$OUT_IOS/libreinos_engine.a"

echo "[build-rust-ios] Building aarch64-apple-ios-sim (release)..."
cargo build --release --target aarch64-apple-ios-sim
cp target/aarch64-apple-ios-sim/release/libreinos_engine.a "$OUT_SIM/libreinos_engine.a"

echo "[build-rust-ios] Done! Static libraries staged in modules/reinos-rust/ios/lib/."
