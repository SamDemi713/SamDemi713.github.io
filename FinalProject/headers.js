const websiteUrl = document.getElementById("websiteUrl");
const checkButton = document.getElementById("checkButton");
const results = document.getElementById("results");

checkButton.addEventListener("click", async function()
{
    const url = websiteUrl.value;
    results.textContent = url;
}
);
