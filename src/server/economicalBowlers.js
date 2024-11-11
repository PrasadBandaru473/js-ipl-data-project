//     Top 10 economical bowlers in the year 2015
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function economicalBowlers() {
  try {
    const deliveriesData = await getDataAsJSON("../data/deliveries.csv");
    const matchesData = await getDataAsJSON("../data/matches.csv");
    const matchesIn2015 = getMatchesIn2015(matchesData, "2015");
    const matcheIds = getmatchesId(matchesIn2015);
    const deliveriesIn2015 = getDeliveriesIn2015(deliveriesData, matcheIds);
    const concededRuns = getConcededRuns(deliveriesIn2015);
    const bowlersEconomy = getbowlersEconomy(concededRuns);
    const topBowlers = getTop10Bowlers(bowlersEconomy);
    const resultPath = "../public/output/economicalBowlers.json";
    const resultAsJSON = JSON.stringify(Object.fromEntries(topBowlers));
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.error(error);
  }
}

function getMatchesIn2015(matchesData, season) {
  return matchesData.filter((match) => match.season === season);
}

function getmatchesId(matchesIn2015) {
  let result = {};
  matchesIn2015.forEach((match) => {
    result[match.id] = true;
  });
  return result;
}

function getDeliveriesIn2015(deliveriesData, matchIds) {
  return deliveriesData.filter((delivery) => matchIds[delivery.match_id]);
}

function getConcededRuns(deliveriesIn2015) {
  let result = {};
  deliveriesIn2015.forEach((delivery) => {
    let currBowler = delivery.bowler;
    let currBallRuns = delivery.total_runs;
    result[currBowler] = result[currBowler] ?? { runs: 0, balls: 0 };
    result[currBowler].runs += Number(currBallRuns);
    result[currBowler].balls += 1;
  });
  return result;
}

function getbowlersEconomy(concededRuns) {
  let result = [];
  for (let bowler in concededRuns) {
    let runsGiven = concededRuns[bowler].runs;
    let oversBowled = concededRuns[bowler].balls / 6;
    result.push([bowler, Math.round((runsGiven / oversBowled) * 100) / 100]);
  }
  return result;
}

function getTop10Bowlers(bowlersEconomy) {
  return bowlersEconomy.sort((a, b) => a[1] - b[1]).slice(0, 10);
}

economicalBowlers();
