#!/bin/sh
# Runs npm/node for this site inside a container: nothing is installed on the PC.
#   ./node.sh npm run build
#   ./node.sh npm start -- --host 0.0.0.0     (http://localhost:3000)
cd "$(dirname "$0")" || exit 1
port=
case " $* " in
  *" start "*|*" serve "*) port="-p 127.0.0.1:${PORT:-3000}:3000" ;;
esac
# shellcheck disable=SC2086  # $port is empty or two words
exec docker run --rm --init -u "$(id -u):$(id -g)" -e HOME=/site/.npm $port \
  -v "$PWD:/site" -w /site node:22-bookworm-slim "$@"
