//     Find the highest number of times one player has been dismissed by another player
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;
async function highestTimesDismissedByABowler() {
  try {
    let deliveriesData = await getDataAsJSON("../data/deliveries.csv");
    let wicketBalls = getWicketBalls(deliveriesData);
    let allDismissals = getAllDismissals(wicketBalls);
    let result = getHigestDismissals(allDismissals);
    const resultPath = "../public/output/highestTimesDismissedByABowler.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getWicketBalls(deliveriesData) {
  return deliveriesData.filter(
    (delivery) =>
      delivery.player_dismissed !== "" && delivery.dismissal_kind !== "run out"
  );
}

function getAllDismissals(wicketBalls) {
  let result = {};
  wicketBalls.forEach((wicket) => {
    let key = wicket.bowler + "," + wicket.player_dismissed;
    result[key] = result[key] ?? 0;
    result[key] += 1;
  });
  return result;
}

function getHigestDismissals(allDismissals) {
  return Object.entries(allDismissals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 1);
}

highestTimesDismissedByABowler();
