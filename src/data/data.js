const { get } = require("http");

const { readFile } = require("fs").promises;

async function getDeliveriesData(path) {
  let deliveries = await readFile(path, "utf8");
  let lineSepratedDeliveryArray = deliveries.split(/\r?\n|\r|\n/g);
  let deliveriesArray = [];
  for (let i = 0; i < lineSepratedDeliveryArray.length; i++) {
    let curr = lineSepratedDeliveryArray[i].split(",");
      if(curr.length != 0) {
        deliveriesArray.push(curr);
    }
  }

  return deliveriesArray;
}

async function getMatchesData(path) {
  let matches = await readFile(path, "utf8");
  let lineSepratedMatchesArray = matches.split(/\r?\n|\r|\n/g);
  let matchesArray = [];
  for (let i = 0; i < lineSepratedMatchesArray.length; i++) {
    let curr = lineSepratedMatchesArray[i].split(",");
    if (curr.length != 0) {
      matchesArray.push(curr);
    }
  }
  return matchesArray;
}

module.exports = { getDeliveriesData, getMatchesData };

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
