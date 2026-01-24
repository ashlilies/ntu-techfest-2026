#!/bin/bash
set -a && source .env && set +a
cwd_name=$(basename "$(pwd)")
if [[ "$cwd_name" != "backend" ]]; then
    echo "Error: Script must be run from the 'backend' directory." >&2
    exit 1
fi
source venv/bin/activate
sqlacodegen_v2 --outfile app/models/generated/generated_models.py $DB_CONNECTION_STRING --schemas auth,public