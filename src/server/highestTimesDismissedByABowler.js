//     Find the highest number of times one player has been dismissed by another player
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;
async function highestTimesDismissedByABowler() {
  try {
    let deliveriesData = await getDataInArray("../data/deliveries.csv");
    let wicketBalls = deliveriesData.filter(
      (delivery) => delivery[18] !== "" && delivery[18] !== undefined
    );
    let allDismissals = {};
    wicketBalls.forEach((wicket) => {
      let dismissal_kind = "run out";
      if(wicket[19] !== dismissal_kind) {
        let key = wicket[8] + "," + wicket[18];
        allDismissals[key] = allDismissals[key] ?? 0;
        allDismissals[key] += 1;
      }
    });
    let resultArray = Object.entries(allDismissals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 1);

    await writeFile(
      "../public/output/highestTimesDismissedByABowler.json",
      JSON.stringify(resultArray[0])
    );
  } catch (error) {
    console.log(error);
  }
}

highestTimesDismissedByABowler();
