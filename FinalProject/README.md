# Website Security Checker

**Developer:** Sam/Smajl Demirovic  
**Course:** CSC 225 – Introduction to Web Development and the Internet  
**Professor:** Briano Bruno  
**Semester:** Fall 2026

## Project Overview

The Website Security Checker is a web application that allows users to analyze HTTP security headers and check whether a URL has been reported as malicious. I chose this project because I am interested in computer science and cybersecurity.

## Features

- HTTP security header analysis.
- Security grades and scores out of 100.
- Recommendations for missing security headers.
- Filtering between all, present and missing headers.
- URL reputation checking.
- Input validation and error handling.
- Responsive design for desktop and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap
- REST APIs
- Git and GitHub
- GitHub Pages

## API Documentation

This project uses the Presend API to retrieve security information.

### Security Headers API

Endpoint:

`https://presend.pages.dev/api/security-headers?url=`

Request method: GET

This endpoint checks eight HTTP security headers and returns a security grade, numerical score, header status and recommendations.

### URL Reputation API

Endpoint:

`https://presend.pages.dev/api/url-reputation?url=`

Request method: GET

This endpoint checks whether a URL has been reported as malicious and returns its reputation status.

Neither endpoint requires an API key in the current implementation.

## How to Use

1. Open the website.
2. Select Security Headers or URL Reputation.
3. Enter a valid URL beginning with HTTP or HTTPS.
4. Click the appropriate analysis button.
5. Review the results.
6. Use the dropdown to filter security headers if needed.

## Project Structure

| File | Purpose |
|---|---|
| index.html | Homepage |
| headers.html | Security headers page |
| headers.js | Security header analysis and filtering |
| reputation.html | URL reputation page |
| reputation.js | URL reputation analysis |
| style.css | Custom website styling |
| README.md | Project documentation |

## Testing

The website was tested using multiple URLs, including GitHub, Google and Example.com.

Testing included:

- Valid URLs.
- Invalid URLs.
- Empty inputs.
- Security header filtering.
- Desktop and mobile layouts.
- External user testing on another device.

## Limitations

The security scores depend on the HTTP headers received by the Presend API. Some websites use bot protection, redirects or server restrictions that may affect the results.

A low security header score does not necessarily mean a website is unsafe. Similarly, a URL that has not been reported as malicious is not guaranteed to be safe.

This project is intended for educational purposes and is not a replacement for a comprehensive security audit.

## Future Improvements

- Improve the presentation of security results.
- Explore additional cybersecurity APIs.
- Improve the accuracy of security assessments.
- Restore modern JavaScript event listeners after the final project has been graded.

## Live Website

https://samdemi713.github.io/FinalProject/index.html

## API Source

https://presend.pages.dev/api

## GitHub Repository

https://github.com/SamDemi713/SamDemi713.github.io/tree/main/FinalProject
