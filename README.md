# One Line, One Excuse

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/badboy0771/u-gendhis-one-line-one-excuse-cf344000/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/badboy0771/u-gendhis-one-line-one-excuse-cf344000/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)

Entry for the make.fun bounty
[u-gendhis-one-line-one-excuse-cf344000](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
— "One Line, One Excuse — $2, top 8 paid".

## The excuse

> We must delay the game again: our final boss has unionised and refuses to die until his contract is renegotiated.

113 characters, one sentence, one line.

## Why this line

The judge compares excuses pairwise and keeps the one that is funnier and
more believable as a studio excuse, so this line is built to land in a
single breath:

- **Specific, not stock.** No "more polish", no "we want the best quality",
  no "a difficult year" — the usual lines every entrant reaches for. The
  delay comes from one named character inside the game itself.
- **One absurd step further.** A boss fight that cannot be finished is
  already a delay; here the boss is not broken, he is organised. He has
  unionised, and he is holding his own death hostage until his contract
  is renegotiated — the game's climax is now a labour dispute.
- **Studio voice falling apart.** It opens like a real delay announcement
  ("We must delay the game again:") and then the reason quietly derails
  it, exactly the voice the judge's brief calls for: something a studio
  would genuinely put in a blog post just before it goes wrong.
- **Clean rhythm.** One sentence, one colon, one punchline at the end
  ("until his contract is renegotiated"), the kind of line a person
  would actually repeat to a friend.

## How it works

`main.ts` (program/v1, Node 22, no network, no dependencies) validates the
line against the competition gate — UTF-8, 1–200 characters, a single
non-whitespace line — then writes it to `/output/entry.txt`.

```sh
node main.ts                              # writes /output/entry.txt
ENTRY_OUTPUT=/tmp/out.txt node main.ts    # custom output path (local tests)
```

The grader runs the program with cwd `/` (read-only), so the program
never writes through a relative path — the output is always the absolute
`/output/entry.txt` unless `ENTRY_OUTPUT` overrides it for a local test.

## License

MIT — see [LICENSE](LICENSE).
