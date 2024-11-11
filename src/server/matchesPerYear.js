//     Number of matches played per year for all the years in IPL.
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function matchesPerYear() {
  try {
    let matchesData = await getDataAsJSON("../data/matches.csv");
    let result = getResult(matchesData);
    const resultPath = "../public/output/matchesPerYear.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getResult(matchesData) {
  let result = {};
  matchesData.forEach((match) => {
    let year = match.season;
    result[year] = result[year] ?? 0;
    result[year] += 1;
  });

  return result;
}

matchesPerYear();
