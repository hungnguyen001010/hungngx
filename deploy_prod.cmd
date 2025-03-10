#!/bin/bash
ssh -p 1985 techcity@103.168.58.99 "bash -i -c 'cd ~/projects/vietnam-frontend && git pull && /bin/bash ./runservice build'"
ssh -p 1985 techcity@103.168.58.102 "bash -i -c 'cd ~/projects/vietnam-frontend && git pull && /bin/bash ./runservice build'"
ssh -p 1985 techcity@103.168.58.99 "bash -i -c 'cd ~/projects/vietnam-frontend && git pull && /bin/bash ./runservice restart prod && ./runservice restart 7104 && ./runservice restart 7105  && ./runservice restart 7106'"
ssh -p 1985 techcity@103.168.58.102 "bash -i -c 'cd ~/projects/vietnam-frontend && git pull && /bin/bash ./runservice restart prod && ./runservice restart 7104 && ./runservice restart 7105  && ./runservice restart 7106'"
