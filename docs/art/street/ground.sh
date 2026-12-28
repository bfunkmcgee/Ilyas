#!/bin/sh
# the ground, seen as the game sees it: the wet street without its lamps, near and far, then what each of the five lamps lays on it (9 minutes on two cores)
cd "$(dirname "$0")"
Y0=286 Y1=640 TAG=_n python3 ground.py base 2.4 80
Y0=636 Y1=880 TAG=_f python3 ground.py base 1.2 48
i=0; for x in 122 352 582 812 1042; do XA=$((x-170)) XB=$((x+170)) Y0=286 Y1=760 python3 ground.py lamp$i 1.2 64; i=$((i+1)); done
