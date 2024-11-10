//     Extra runs conceded per team in the year 2016
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function extraRunsPerTeam() {
  try{
  let deliveriesData = await getDataInArray("../data/deliveries.csv");
  let result = {};

  deliveriesData.forEach((delivery) => {
    let extraRuns = delivery[16];
    let bowlingTeam = delivery[3];
    if (bowlingTeam !== undefined && bowlingTeam.length !== 0) {
      result[bowlingTeam] = result[bowlingTeam] ?? 0;
      result[bowlingTeam] += Number(extraRuns);
    }
  });
  await writeFile(
    "../public/output/extraRunsPerTeam.json",
    JSON.stringify(result)
  );}catch(error) {
  console.log(error);
}
}

extraRunsPerTeam();
