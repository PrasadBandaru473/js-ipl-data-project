//     Number of matches played per year for all the years in IPL.
const {getMatchesData} = require('../data/data');
const {writeFile} = require('fs').promises;
async function matches() {
    let matchesData = await getMatchesData('../data/matches.csv');
    let result = {};
    for(let index = 1; index < matchesData.length; index++) {
        let year = matchesData[index][1];
        if(year !== undefined) {
            result[year] =result[year] ?? 0;
            result[year] += 1;
        }
    }
    await writeFile('../public/output/ResultOfMatchesPerYear.json',JSON.stringify(result));
}

matches();