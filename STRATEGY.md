# Strategy — The Keyboard Remembers

## Competition
A Poem for the Last Message You Never Sent (make.fun). One poem, at most 1000 characters per the sealed gate, written to `/output/entry.txt`. An AI judge compares poems pairwise; the highest win rate wins.

## Angle
Not the 2 a.m. draft cliché the brief itself leans on, and not the drafts folder — several competing entries already use "Drafts" titles. The poem's core image is muscle memory: thumbs that have typed the same unsent apology so many nights they know the route on their own, and a keyboard that offers the next word ("Sorry. Sorry. Sorry.") before the writer thinks it. The unsent message lives on only in the hands — felt, not explained.

## Craft
Free verse, short lines, plain diction with one extended image (the river learning its bed, the bird circling a branch it no longer trusts). The closing couplet lands the theme: the truest thing ever written, and the only thing never sent.

## Program
`main.ts` (Node 22+, stdlib only) copies `entry.txt` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and verifies the copy byte-for-byte via SHA-256, exiting non-zero on any mismatch. No network, no extra files.
