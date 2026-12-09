# IPL data project

Answers nine questions about the Indian Premier League from two CSV files (`matches.csv` and
`deliveries.csv`), in plain Node.js with no libraries. The CSV parsing is hand-written.

Each script in `src/server/` answers one question and writes its result to `src/public/output/`:

| Script | Question |
|---|---|
| `matchesPerYear.js` | Matches played per year |
| `matchesWonPerTeam.js` | Matches won per team per year |
| `extraRunsPerTeam.js` | Extra runs conceded per team in 2016 |
| `economicalBowlers.js` | Top 10 economical bowlers in 2015 |
| `tossAndMatchWin.js` | Times each team won both the toss and the match |
| `highestPOTM.js` | Player with the most Player of the Match awards each season |
| `batsmanStrikeRateEachSeason.js` | Strike rate of a batsman for each season |
| `highestTimesDismissedByABowler.js` | Most times one player was dismissed by another |
| `bestEconomyBowlerInSuperOver.js` | Bowler with the best economy in super overs |

## Run

The scripts read the CSV files by relative path, so run them from `src/server`:

```bash
cd src/server
node matchesPerYear.js
```
