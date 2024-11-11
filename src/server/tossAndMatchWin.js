//     Find the number of times each team won the toss and also won the match
const getDataAsJSON = require("../data/data");
const { writeFile } = require("fs").promises;

async function tossAndMatchWin() {
  try {
    let matchesData = await getDataAsJSON("../data/matches.csv");
    const result = getResult(matchesData);
    const resultPath = "../public/output/tossAndMatchWin.json";
    const resultAsJSON = JSON.stringify(result);
    await writeFile(resultPath, resultAsJSON);
  } catch (error) {
    console.log(error);
  }
}

function getResult(matchesData) {
  let result = {};
  matchesData.forEach((match) => {
    let tossWinner = match.toss_winner;
    let matchWinner = match.winner;
    if (tossWinner === matchWinner) {
      result[tossWinner] = result[tossWinner] ?? 0;
      result[tossWinner] += 1;
    }
  });
  return result;
}

tossAndMatchWin();
