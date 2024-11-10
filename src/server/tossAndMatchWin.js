//     Find the number of times each team won the toss and also won the match
const getDataInArray = require("../data/data");
const { writeFile } = require("fs").promises;

async function tossAndMatchWin() {
  try {
    let matchesData = await getDataInArray("../data/matches.csv");

    let result = {};
    matchesData.forEach((match) => {
      let tossWinner = match[6];
      let matchWinner = match[10];
      if (tossWinner === matchWinner && tossWinner != undefined && matchWinner != undefined) {
        result[tossWinner] = result[tossWinner] ?? 0;
        result[tossWinner] += 1;
      }
    });

    await writeFile(
      "../public/output/tossAndMatchWin.json",
      JSON.stringify(result)
    );
  } catch (error) {
    console.log(error);
  }
}

tossAndMatchWin();
