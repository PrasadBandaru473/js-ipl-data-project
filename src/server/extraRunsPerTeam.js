//     Extra runs conceded per team in the year 2016
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function extraRunsPerTeam() {
  try {
    let deliveriesData = await getDataAsJSON("../data/deliveries.csv");
    let result = getResult(deliveriesData);
    const resultPath = "../public/output/extraRunsPerTeam.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.error(error);
  }
}

function getResult(deliveriesData) {
  let result = {};
  deliveriesData.forEach((delivery) => {
    let extraRuns = delivery.extra_runs;
    let bowlingTeam = delivery.bowling_team;
    result[bowlingTeam] = result[bowlingTeam] ?? 0;
    result[bowlingTeam] += Number(extraRuns);
  });
  return result;
}

extraRunsPerTeam();
