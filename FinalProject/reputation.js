const websiteUrl = document.getElementById("websiteUrl");
const checkButton = document.getElementById("checkButton");
const results = document.getElementById("results");

checkButton.addEventListener("click", async function()
{

const url = websiteUrl.value;

   if (url === "")
{
    // Display an error message in results
   results.textContent = "Please enter a website URL.";
   return;
}
   
const apiUrl = "https://presend.pages.dev/api/url-reputation?url=" + encodeURIComponent(url);

const response = await fetch(apiUrl);

const data = await response.json();

console.log(data);

   results.textContent = "Status: " + data.status + " | " + data.note;


}
);
