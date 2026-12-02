const websiteUrl = document.getElementById("websiteUrl");

const results = document.getElementById("results");

async function checkReputation()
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

if (data.malicious === true)
{
    results.textContent = "Status: Reported as malicious | " + data.note;
}
else if (data.status === "not_found" && data.malicious === false)
{
    results.textContent = "Status: Not listed as malicious | " + data.note;
}
else
{
    results.textContent = "Status: Reputation unknown | " + data.note;
}
}
catch (error)
{
    results.textContent = "Unable to connect to the API.";
}
}
