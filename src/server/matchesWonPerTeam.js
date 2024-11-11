//     Number of matches won per team per year in IPL.
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function matchesWonPerTeam() {
  try {
    const matchesData = await getDataAsJSON("../data/matches.csv");
    const result = getResult(matchesData);
    const resultPath = "../public/output/matchesWonPerTeam.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getResult(matchesData) {
  let result = {};
  matchesData.forEach((match) => {
    let winner = match.winner;
    let year = match.season;
    if (winner !== "") {
      result[winner] = result[winner] ?? {};
      result[winner][year] = result[winner][year] ?? 0;
      result[winner][year] += 1;
    }
  });
  return result;
}

matchesWonPerTeam();
