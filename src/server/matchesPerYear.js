//     Number of matches played per year for all the years in IPL.
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function matchesPerYear() {
  try{
  let matchesData = await getDataInArray("../data/matches.csv");
  let result = {};
  matchesData.forEach((match) => {
    let year = match[1];
    if (year !== undefined) {
      result[year] = result[year] ?? 0;
      result[year] += 1;
    }
  });

  await writeFile(
    "../public/output/matchesPerYear.json",
    JSON.stringify(result)
  );
  }catch(error) {
  console.log(error);
}
}

matchesPerYear();
