#!/bin/bash
ssh root@103.168.58.133 "cd ~/projects/vietnam-frontend && git pull && ./runservice build && ./runservice restart"
