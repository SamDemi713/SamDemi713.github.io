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
   if (!websiteUrl.checkValidity() || !(url.startsWith("https://") || url.startsWith("http://")))
{
    results.textContent = "Please enter a valid HTTP or HTTPS URL.";
    return;
}
   
const apiUrl = "https://presend.pages.dev/api/url-reputation?url=" + encodeURIComponent(url);

try
{

   results.textContent = "Checking URL reputation...";

const response = await fetch(apiUrl);

const data = await response.json();

   if (!response.ok || typeof data.status !== "string")
{
    results.textContent = "Unable to retrieve reputation data.";
    return;
}

console.log(data);

   results.textContent = "Status: " + data.status + " | " + data.note;

}
catch (error)
   {
      results.textContent = "Unable to connect to the API.";
   }
}
);
