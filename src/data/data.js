const { readFile } = require("fs").promises;
async function getDataAsJSON(path) {
  const data = await readFile(path, "utf8");
  const lineSepratedData = getLineSeparatedData(data);
  const dataAsArray = getDataAsArray(lineSepratedData);
  return getResult(dataAsArray);
}

function getDataAsArray(lineSepratedData) {
  return lineSepratedData
    .map((line) => line.split(","))
    .filter((line) => line !== undefined);
}

function getLineSeparatedData(data) {
  const lineSeparaterRegex = /\r?\n|\r|\n/g;
  return data.split(lineSeparaterRegex).filter((line) => line !== "");
}

function getResult(dataAsArray) {
  const keys = dataAsArray.shift();
  return dataAsArray.map((line) => {
    return getObject(line,keys);
  });
}

function getObject(line,keys) {
  let resultObject = {};
  line.map((value, index) => resultObject[keys[index]] = value);
  return resultObject;
}

module.exports = getDataAsJSON;
