#!/bin/bash
cd $(dirname $(readlink -f $0))

curl --location 'https://api.cloudflare.com/client/v4/zones/4141d4bedc08725ad70164015ef52528/purge_cache' \
 --header 'Content-Type: application/json' \
 --header 'Authorization: Bearer _skH9vKeMrKkEKuRhbpMUQ9XrOoM3z_P3RUDj2Fr' \
 --data '{ "purge_everything": true }'

