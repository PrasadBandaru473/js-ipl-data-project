//     Find a player who has won the highest number of Player of the Match awards for each season
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;

async function highestPOTM() {
  try {
    let matchesData = await getDataAsJSON("../data/matches.csv");
    let seasonPOTM = getSeasonPOTM(matchesData);
    let sortedSeasonPOTM = getSortedSeasonPOTM(seasonPOTM);
    let result = topPlayerOfSeason(sortedSeasonPOTM);
    const resultPath = "../public/output/highestPOTM.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getSeasonPOTM(matchesData) {
  let result = {};
  matchesData.forEach((match) => {
    let season = match.season;
    let player = match.player_of_match;
    result[season] = result[season] ?? {};
    result[season][player] = result[season][player] ?? 0;
    result[season][player] += 1;
  });
  return result;
}

function getSortedSeasonPOTM(seasonPOTM) {
  return Object.entries(seasonPOTM).map((season) => {
    return [season[0], Object.entries(season[1]).sort((a, b) => b[1] - a[1])];
  });
}

function topPlayerOfSeason(sortedSeasonPOTM) {
  let result = {};
  sortedSeasonPOTM.forEach((season) => {
    result[season[0]] = season[1][0];
  });
  return result;
}
highestPOTM();
