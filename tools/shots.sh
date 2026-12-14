#!/bin/bash
# Renders stills of the fold states into tools/shots/
cd "$(dirname "$0")/.." && mkdir -p tools/shots
U="file://$PWD/index.html"
shot(){ npx --yes playwright screenshot --channel=chrome --viewport-size=1500,900 --wait-for-selector='body[data-ready]' --wait-for-timeout=1500 "$U?$2" "tools/shots/$1.png" >/dev/null 2>&1 && echo "ok $1" || echo "FAIL $1"; }
shot 1_open-binnenzijde "t=0"
shot 2_flap-vouwt-in "t=0.55"
shot 3_flap-dicht "t=1"
shot 4_cover-vouwt-dicht "t=1.55"
shot 5_gesloten-voor "t=2"
shot 6_gesloten-achter "t=2&f=1"
shot 7_open-buitenzijde "t=0&f=1"
