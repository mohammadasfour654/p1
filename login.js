document.getElementById("loginForm").onsubmit = (e) => {
  e.preventDefault();

  const inputs = document.querySelectorAll("input");

  let valid = true;

  inputs.forEach(input => {
    if(!input.value){
      input.style.border = "1px solid red";
      valid = false;
    }
  });

  if(!valid){
    alert("عبّي كل الحقول");
    return;
  }

  alert("🔥 تم تسجيل الدخول (تجريبي)");

  // لاحقاً:
  // window.location.href = "dashboard.html";
};