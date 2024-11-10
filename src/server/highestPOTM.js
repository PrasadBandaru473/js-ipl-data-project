//     Find a player who has won the highest number of Player of the Match awards for each season
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;

async function highestPOTM() {
  try {
    let matchesData = await getDataInArray("../data/matches.csv");

    let result = {};
    let seasonPOTM = {};
    matchesData.forEach((match) => {
      let season = match[1];
      let player = match[13];
      if (player != undefined) {
        seasonPOTM[season] = seasonPOTM[season] ?? {};
        seasonPOTM[season][player] = seasonPOTM[season][player] ?? 0;
        seasonPOTM[season][player] += 1;
      }
    });
    let sortedSeasonPOTM = [];
    Object.entries(seasonPOTM).forEach((season) => {
      sortedSeasonPOTM.push([season[0],
        Object.entries(season[1]).sort((a, b) => b[1] - a[1])]);
    });
    sortedSeasonPOTM.forEach(season => {
        result[season[0]] = season[1][0];
    })
    await writeFile(
      "../public/output/highestPOTM.json",
      JSON.stringify(result)
    );
  } catch (error) {
    console.log(error);
  }
}

highestPOTM();
