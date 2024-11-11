//     Find the bowler with the best economy in super overs
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function bestEconomyBowlerInSuperOver() {
  try {
    const deliveriesData = await getDataAsJSON("../data/deliveries.csv");
    const superOverDeliveries = getSuperOverDeliveries(deliveriesData);
    const allBowlersRunsInSuperOver =
      getAllBowlersRunsInSuperOver(superOverDeliveries);
    const bowlersEconomy = getEconomyOfAllBowlers(allBowlersRunsInSuperOver);
    const bestEconomyBowler = getbestEconomyBowler(bowlersEconomy);
    const pathForResult = "../public/output/bestEconomyBowlerInSuperOver.json";
    const resutAsJSON = JSON.stringify(bestEconomyBowler);
    await writeFile(pathForResult, resutAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getSuperOverDeliveries(deliveriesData) {
  return deliveriesData.filter((delivery) => {
    let isSuperOver = delivery.is_super_over;
    return Number(isSuperOver) !== 0;
  });
}

function getAllBowlersRunsInSuperOver(superOverDeliveries) {
  let result = {};
  superOverDeliveries.forEach((delivery) => {
    let currBowler = delivery.bowler;
    let currBallRuns = delivery.total_runs;
    result[currBowler] = result[currBowler] ?? { runs: 0, balls: 0 }; //[0,0] = [runs,balls]
    result[currBowler].runs += Number(currBallRuns);
    result[currBowler].balls += 1;
  });
  return result;
}

function getEconomyOfAllBowlers(allBowlersRunsInSuperOver) {
  let bowlersEconomy = [];
  for (let bowler in allBowlersRunsInSuperOver) {
    let runsGiven = allBowlersRunsInSuperOver[bowler].runs;
    let oversBowled = allBowlersRunsInSuperOver[bowler].balls / 6;
    bowlersEconomy.push([
      bowler,
      Math.round((runsGiven / oversBowled) * 100) / 100, //rounding upto two digits
    ]);
  }
  return bowlersEconomy;
}

function getbestEconomyBowler(bowlersEconomy) {
  return bowlersEconomy.sort((a, b) => a[1] - b[1]).slice(0, 1);
}
bestEconomyBowlerInSuperOver();
