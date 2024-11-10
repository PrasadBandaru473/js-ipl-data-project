//     Top 10 economical bowlers in the year 2015
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function economicalBowlers() {
  try {
    let deliveriesData = await getDataInArray("../data/deliveries.csv");
    let matchesData = await getDataInArray("../data/matches.csv");
    let matchesIn2015 = matchesData.filter((match) => match[1] === "2015");
    let firstId = Number(matchesIn2015[0][0]);
    let lastId = Number(matchesIn2015[matchesIn2015.length - 1][0]);
    let deliveriesIn2015 = deliveriesData.filter(
      (delivery) =>
        Number(delivery[0]) >= firstId && Number(delivery[0]) <= lastId
    );

    let bowlersRunsForAllBalls = {};

    deliveriesIn2015.forEach((delivery) => {
      let currBowler = delivery[8];
      let currBallRuns = delivery[17];
      if (currBowler !== undefined) {
        bowlersRunsForAllBalls[currBowler] = bowlersRunsForAllBalls[
          currBowler
        ] ?? [0, 0];
        bowlersRunsForAllBalls[currBowler][0] += Number(currBallRuns);
        bowlersRunsForAllBalls[currBowler][1] += 1;
      }
    });

    let bowlersEconomy = [];
    for (let bowler in bowlersRunsForAllBalls) {
      let oversBowled = bowlersRunsForAllBalls[bowler][1] / 6;
      let runsGiven = bowlersRunsForAllBalls[bowler][0];
      bowlersEconomy.push([
        bowler,
        Math.round((runsGiven / oversBowled) * 100) / 100,
      ]);
    }

    let topBowlers = bowlersEconomy.sort((a, b) => a[1] - b[1]).slice(0, 10);
    await writeFile(
      "../public/output/economicalBowlers.json",
      JSON.stringify(Object.fromEntries(topBowlers))
    );
  } catch (error) {
    console.log(error);
  }
}

economicalBowlers();
