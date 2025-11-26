#!/usr/bin/env bash
cd "$(dirname "$0")/.."
if [ -f ".env.test" ]; then
  export $(grep -v '^#' .env.test | xargs)
fi
python integration_tests/daraja_integration.py
