// Show/hide reason input if "No" is selected for staying in camp
document.querySelectorAll('input[name="stay"]').forEach(function(radio) {
  radio.addEventListener("change", function() {
    if (document.getElementById("stayno").checked) {
      document.getElementById("reasonbox").style.display = "block";
    } else {
      document.getElementById("reasonbox").style.display = "none";
      document.getElementById("reason").value = "";
    }
  });
});

// Limit sports selection to 2 (shows error message, no alert)
const sportsList = document.querySelectorAll('#sports-list input[type="checkbox"]');
const sportsError = document.getElementById("sports-error");
sportsList.forEach(cb => {
  cb.addEventListener('change', function() {
    let checked = document.querySelectorAll('#sports-list input[type="checkbox"]:checked');
    if (checked.length > 2) {
      this.checked = false;
      sportsError.textContent = "You can only select up to 2 sports.";
      setTimeout(() => sportsError.textContent = "", 2000);
    } else {
      sportsError.textContent = "";
    }
  });
});

// Vocational skill must be one (radio handles this, but for safety, you can show a message if none selected on submit)
const skillError = document.getElementById("skill-error");

// Handle form submission and "OK" to return to form
document.getElementById("regForm").addEventListener("submit", function(event) {
  event.preventDefault();
  // Check vocational skill (should always be true due to required, but extra safety)
  let skillSelected = document.querySelector('input[name="skill"]:checked');
  if (!skillSelected) {
    skillError.textContent = "Please select a vocational skill.";
    return;
  } else {
    skillError.textContent = "";
  }
  document.getElementById("regForm").style.display = "none";
  let firstname = document.getElementById("firstname").value;
  let lastname = document.getElementById("lastname").value;
  document.getElementById("user-name").textContent = firstname + " " + lastname;
  document.getElementById("success-card").style.display = "block";
});

// OK button to go back to form
let okBtn = document.createElement("button");
okBtn.textContent = "OK";
okBtn.type = "button";
okBtn.style.marginTop = "18px";
okBtn.style.background = "#512da8";
okBtn.style.color = "#fff";
okBtn.style.borderRadius = "8px";
okBtn.style.padding = "10px 22px";
okBtn.style.fontWeight = "bold";
okBtn.style.fontSize = "1em";
okBtn.style.border = "none";
okBtn.style.cursor = "pointer";
okBtn.onclick = function() {
  document.getElementById("regForm").reset();
  document.getElementById("regForm").style.display = "block";
  document.getElementById("success-card").style.display = "none";
  sportsError.textContent = "";
  skillError.textContent = "";
};
document.getElementById("success-card").appendChild(okBtn);
