// Home page
function gotohome() {
    window.location.href = "home.html";
}

// Admin page
function gotoadmin() {
    window.location.href = "admin.html";
}

// Login page
function gotologin() {
    window.location.href = "index.html";
}

// Register Complaint page
function gotoregister() {
    window.location.href = "register.html";
}
function gotoadmin(){
    window.location.href="admin.html";
}
 function godashbord(){
    window.location.href="dashboard.html";
 }
 function goregistration(){
    window.location.href="register.html";
 }
  const year = new Date().getFullYear();
  document.getElementById("copyright").innerHTML =
    `© ${year} Complaint Portal. All rights reserved.`;
