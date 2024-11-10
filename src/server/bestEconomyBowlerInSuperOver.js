//     Find the bowler with the best economy in super overs
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function bestEconomyBowlerInSuperOver() {
  try {
    let matchesData = await getDataInArray("../data/deliveries.csv");
    let result = {};

    let superOverDeliveries = matchesData.filter(
      (delivery) => Number(delivery[9]) !== 0
    );
    let allBowlersRunsInSuperOver = {};
    superOverDeliveries.forEach((delivery) => {
      let currBowler = delivery[8];
      let currBallRuns = delivery[17];
      if (currBowler !== undefined) {
        allBowlersRunsInSuperOver[currBowler] = allBowlersRunsInSuperOver[
          currBowler
        ] ?? [0, 0];
        allBowlersRunsInSuperOver[currBowler][0] += Number(currBallRuns);
        allBowlersRunsInSuperOver[currBowler][1] += 1;
      }
    });

    let bowlersEconomy = [];
    for (let bowler in allBowlersRunsInSuperOver) {
      let oversBowled = allBowlersRunsInSuperOver[bowler][1] / 6;
      let runsGiven = allBowlersRunsInSuperOver[bowler][0];
      bowlersEconomy.push([
        bowler,
        Math.round((runsGiven / oversBowled) * 100) / 100,
      ]);
    }

    let bestEconomyBowler = bowlersEconomy.sort((a,b) => a[1] - b[1]).slice(0,1);
    await writeFile(
      "../public/output/bestEconomyBowlerInSuperOver.json",
      JSON.stringify(bestEconomyBowler)
    );
  } catch (error) {
    console.log(error);
  }
}

bestEconomyBowlerInSuperOver();
