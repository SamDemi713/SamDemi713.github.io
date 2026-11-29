async function getCatFacts() {
  const url = "https://brianobruno.github.io/cats.json";

  const options = {
    method: "GET",
  };

  const response = await fetch(url, options);

  const result = await response.text();

  const myObj = JSON.parse(result);

  console.log(myObj);

  myObj.facts.sort((a, b) => a.factId - b.factId);

  document.getElementById("catImage").src = myObj.catPhoto;

  const table = document.getElementById("catFacts");

  table.innerHTML = "";

  for (let fact of myObj.facts) {
    const row = table.insertRow();

    row.insertCell(0).textContent = fact.factId;

    row.insertCell(1).textContent = fact.text;
  }
}
document.getElementById("loadFacts").addEventListener("click", getCatFacts);
