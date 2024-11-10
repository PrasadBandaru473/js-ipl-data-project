const { readFile } = require("fs").promises;

async function getDataInArray(path) {
  let data = await readFile(path, "utf8");
  let lineSepratedData = data.split(/\r?\n|\r|\n/g);
  let dataArray = lineSepratedData
    .map((stringInDataArray) => stringInDataArray.split(","))
    .filter(
      (stringInDataArray) =>
        !isNaN(Number(stringInDataArray[0])) &&
        stringInDataArray[0] != undefined
    );
  return dataArray;
}


module.exports = getDataInArray;

// 0 match_id
// 1 inning
// 2 batting_team
// 3 bowling_team
// 4 over
// 5 ball
// 6 batsman
// 7 non_striker
// 8 bowler
// 9 is_super_over
// 10 wide_runs
// 11 bye_runs
// 12 legbye_runs
// 13 noball_runs
// 14 penalty_runs
// 15 batsman_runs
// 16 extra_runs
// 17 total_runs
// 18 player_dismissed
// 19 dismissal_kind
// 20 fielder

// 0 id
// 1 season
// 2 city
// 3 date
// 4 team1
// 5 team2
// 6 toss_winner
// 7 toss_decision
// 8 result
// 9 dl_applied
// 10 winner
// 11 win_by_runs
// 12 win_by_wickets
// 13 player_of_match
// 14 venue
// 15 umpire1
// 16 umpire2
