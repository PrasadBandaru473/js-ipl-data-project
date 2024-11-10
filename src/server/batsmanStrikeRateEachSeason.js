//     Find the strike rate of a batsman for each season
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function batsmanStrikeRateEachSeason(bastman) {
  try {
    let matchesData = await getDataInArray("../data/matches.csv");
    let deliveriesData = await getDataInArray("../data/deliveries.csv");
    // Taking ids and years from matches
    let idAndYear = {};
    matchesData.forEach((match) => {
      idAndYear[match[0]] = match[1];
    });
    let result = {};
    // calculating runs for each season
    let runsPerSeason = {};
    deliveriesData.forEach((delivery) => {
      let currBatsman = delivery[6];
      let bastmanRuns = delivery[15];
      let id = delivery[0];
      let year = idAndYear[id];
      if (currBatsman === bastman) {
        runsPerSeason[year] = runsPerSeason[year] ?? [0, 0];
        runsPerSeason[year][0] += Number(bastmanRuns);
        runsPerSeason[year][1] += 1;
      }
    });
    // calculating strike rate for each season
    Object.entries(runsPerSeason).forEach((year) => {
      result[year[0]] = Math.round((year[1][0] / year[1][1]) * 100 * 100) / 100;
    });
    //writing in the output file
    await writeFile(
      "../public/output/batsmanStrikeRateEachSeason.json",
      JSON.stringify({ [bastman]: result })
    );
  } catch (error) {
    console.log(error);
  }
}

// calling the function by providing bastman name

batsmanStrikeRateEachSeason("V Kohli");
