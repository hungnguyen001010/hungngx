#!/bin/bash
ssh -p 1985 techcity@103.168.58.99 "cd ~/projects/vietnam-frontend && git pull && ./runservice build"
ssh -p 1985 techcity@103.168.58.102 "cd ~/projects/vietnam-frontend && git pull && ./runservice build"
#ssh -p 1985 techcity@103.168.58.99 "cd ~/projects/vietnam-frontend && ./runservice restart prod && ./runservice_7104 restart && ./runservice_7105 restart && ./runservice_7106 restart"
#ssh -p 1985 techcity@103.168.58.102 "cd ~/projects/vietnam-frontend && ./runservice restart prod && ./runservice_7104 restart && ./runservice_7105 restart && ./runservice_7106 restart"
