//     Number of matches won per team per year in IPL.
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function matchesWonPerTeam() {
  try {
    let matchesData = await getDataInArray("../data/matches.csv");
    let result = {};

    matchesData.forEach((match) => {
      let winner = match[10];
      let year = match[1];
      if (winner !== undefined && winner.length !== 0) {
        result[winner] = result[winner] ?? {};
        result[winner][year] = result[winner][year] ?? 0;
        result[winner][year] += 1;
      }
    });

    await writeFile(
      "../public/output/matchesWonPerTeam.json",
      JSON.stringify(result)
    );
  } catch (error) {
    console.log(error);
  }
}

matchesWonPerTeam();
