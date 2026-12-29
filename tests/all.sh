#!/bin/bash
# Every test, four at a time (more at once makes the timed ones fail by chance). About five minutes on four cores.
#   bash tests/all.sh [folder for the full output]        NODE_PATH must hold jsdom and the rest
cd "$(dirname "$0")/.." || exit 1
export O=${1:-/tmp/verse-tiles-tests}; mkdir -p "$O"
printf '%s\n' "app en" "app zh" "app ms" "review -" "choice -" "back en" "back zh" "back ms" "send en" "send zh" "send ms" "code -" "marks -" "find -" "life en" "life zh" "life ms" "days -" "creed -" "bless -" "avb -" "unfit -" "tile -" "seek -" "offline -" "whole -" "install -" "hold -" "lines -" "pages en" "pages zh" "pages ms" |
xargs -P4 -L1 bash -c 'l=$1; [ "$l" = - ] && l=; ONLY=$l node "tests/$0-test.js" > "$O/$0-$1.txt" 2>&1; echo "$0 $1: $(tail -n1 "$O/$0-$1.txt" | cut -c1-80)"'
