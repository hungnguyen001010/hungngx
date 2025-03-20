#!/bin/bash
cd $(dirname $(readlink -f $0))

curl --location 'http://103.168.58.99:7103/clear-cache' 
curl --location 'http://103.168.58.99:7104/clear-cache' 
curl --location 'http://103.168.58.99:7105/clear-cache' 
curl --location 'http://103.168.58.99:7106/clear-cache' 


curl --location 'http://103.168.58.102:7103/clear-cache' 
curl --location 'http://103.168.58.102:7104/clear-cache' 
curl --location 'http://103.168.58.102:7105/clear-cache' 
curl --location 'http://103.168.58.102:7106/clear-cache' 

curl --location 'https://api.cloudflare.com/client/v4/zones/4141d4bedc08725ad70164015ef52528/purge_cache' \
 --header 'Content-Type: application/json' \
 --header 'Authorization: Bearer _skH9vKeMrKkEKuRhbpMUQ9XrOoM3z_P3RUDj2Fr' \
 --data '{ "purge_everything": true }'

