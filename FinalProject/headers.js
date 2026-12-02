const websiteUrl = document.getElementById("websiteUrl");

const results = document.getElementById("results");

const headerFilter = document.getElementById("headerFilter");

let headerData = null;

async function checkHeaders()
{
   headerData = null;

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
   
const apiUrl = "https://presend.pages.dev/api/security-headers?url=" + encodeURIComponent(url);

try
{
   results.textContent = "Analyzing website...";
   
const response = await fetch(apiUrl);

const data = await response.json();

   if (!response.ok || !Array.isArray(data.checks))
{
    results.textContent = "Unable to retrieve security data.";
    return;
}

console.log(data);

   headerData = data;
   
results.textContent = "Security Grade: " + data.grade + " | Score: " + data.score + "/100";

   for (const check of data.checks)
   {
      const paragraph = document.createElement("p");
      paragraph.textContent = check.header + " - " + (check.present ? "Present" : "Missing") + " - " + check.points + "/" + check.max_points + " | " + check.advice
      results.appendChild(paragraph);
   }
}
catch (error)
   {
      results.textContent = "Unable to connect to the API.";
   }
}
function filterHeaders()
{
    if (headerData === null)
    {
        return;
    }

    const filter = headerFilter.value;

   results.textContent = "Security Grade: " + headerData.grade + " | Score: " + headerData.score + "/100";

   for (const check of headerData.checks)
{
   if (filter === "all" ||
    (filter === "present" && check.present) ||
    (filter === "missing" && !check.present))
{
   const paragraph = document.createElement("p");
   paragraph.textContent = check.header + " - " + (check.present ? "Present" : "Missing") + " - " + check.points + "/" + check.max_points + " | " + check.advice
   results.appendChild(paragraph);
}
}
}
