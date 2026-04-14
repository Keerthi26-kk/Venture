function goToDashboard() {
  const file = document.getElementById("fileInput").files[0];

  if (!file) {
    alert("Please upload a file first!");
    return;
  }

  // Move to dashboard page
  window.location.href = "dashboard.html";
}