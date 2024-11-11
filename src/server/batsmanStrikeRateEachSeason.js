//     Find the strike rate of a batsman for each season
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;

async function batsmanStrikeRateEachSeason(batsman) {
  try {
    const matchesData = await getDataAsJSON("../data/matches.csv");
    const deliveriesData = await getDataAsJSON("../data/deliveries.csv");
    const idAndYear = getIdAndYear(matchesData);
    const runsPerSeason = getRunsPerSeason(deliveriesData, idAndYear, batsman);
    const result = calculateStrikeRate(runsPerSeason);
    const resultAsJSON = JSON.stringify({ [batsman]: result });
    const pathForResult = "../public/output/batsmanStrikeRateEachSeason.json";
    await writeFile(pathForResult, resultAsJSON);
  } catch (error) {
    console.error(error);
  }
}

function getIdAndYear(matchesData) {
  let result = {};
  matchesData.forEach((match) => {
    result[match.id] = match.season;
  });
  return result;
}

function getRunsPerSeason(deliveriesData, idAndYear, batsman) {
  let result = {};
  deliveriesData.forEach((delivery) => {
    let currBatsman = delivery.batsman;
    let batsmanRuns = delivery.batsman_runs;
    let id = delivery.match_id;
    let year = idAndYear[id];
    if (currBatsman === batsman) {
      result[year] = result[year] ?? { runs: 0, balls: 0 };
      result[year].runs += Number(batsmanRuns);
      result[year].balls += 1;
    }
  });
  return result;
}

function calculateStrikeRate(runsPerSeason) {
  let result = {};
  for (let year in runsPerSeason) {
    let currYearRuns = runsPerSeason[year].runs;
    let currYearBalls = runsPerSeason[year].balls;
    result[year] = Math.round((currYearRuns / currYearBalls) * 100 * 100) / 100;
  }
  return result;
}

batsmanStrikeRateEachSeason("V Kohli");
