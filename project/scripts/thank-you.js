const params = new URLSearchParams(window.location.search);
let fName = params.get("firstName");
let lName = params.get("lastName");
let email = params.get("emailAddress");
let phone = params.get("phoneNumber");

document.querySelector("main").innerHTML = `
<p>
    Thank you <strong>${lName} ${fName}</strong> for using this site and taking your time to fill out this form.
</p>
<p>
    If anything changes, when we further update and upgrade the site, we will contact you via your <u>email address</u> (<strong>${email}</strong>) and/or <u>phone number</u> (<strong>${phone}</strong>); 
</p>
`
