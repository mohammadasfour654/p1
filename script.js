/* ================= GLOBAL ================= */
let selectedType = null;
let flowType = "student"; // student | company
let skills = [];
let projects = [];

/* ================= STEP 1 ================= */

/* SELECT TYPE */
document.querySelectorAll(".card").forEach(card => {
  card.onclick = () => {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");

    selectedType = card.dataset.type;
    flowType = selectedType; // 🔥 تحديد نوع الفلو

    checkStep1();
  };
});

/* CHECK STEP1 */
document.getElementById("agree").onchange = checkStep1;

function checkStep1() {
  document.getElementById("next1").disabled =
    !(selectedType && document.getElementById("agree").checked);
}

/* ================= STEP CONTROL ================= */
function showStep(step) {

  document.querySelectorAll(".step-content").forEach(s => s.classList.remove("active"));

  // 🔥 تحديد أي step يظهر حسب نوع الحساب
  if(flowType === "company"){
    if(step === 2){
      document.getElementById("step2-company").classList.add("active");
    } else if(step === 3){
      document.getElementById("step3-company").classList.add("active");
    } else {
      document.getElementById("step" + step).classList.add("active");
    }
  } else {
    document.getElementById("step" + step).classList.add("active");
  }

  updateStepper(step);

  // تحميل صفحة المراجعة للطلاب فقط
  if(step === 4 && flowType === "student"){
    loadReview();
  }
}

/* تحديث Stepper */
function updateStepper(step){

  const steps = document.querySelectorAll(".step");

  steps.forEach((s, i) => {
    s.classList.remove("active","completed");

    if(flowType === "company"){
      // إخفاء الخطوة الرابعة
      if(i > 2){
        s.style.display = "none";
        return;
      } else {
        s.style.display = "block";
      }
    } else {
      s.style.display = "block";
    }

    if(i < step-1) s.classList.add("completed");
    else if(i === step-1) s.classList.add("active");
  });
}

/* NEXT TO STEP 2 */
document.getElementById("next1").onclick = () => showStep(2);

/* ================= STEP 2 (STUDENT) ================= */

const skillInput = document.getElementById("skillInput");
const skillsList = document.getElementById("skillsList");

document.getElementById("addSkill").onclick = () => {
  const value = skillInput.value.trim();

  if (!value) return;

  if (skills.length >= 5) {
    alert("الحد الأقصى 5 مهارات");
    return;
  }

  if (skills.includes(value)) {
    alert("المهارة مضافة مسبقاً");
    return;
  }

  skills.push(value);
  renderSkills();
  skillInput.value = "";
};

function renderSkills() {
  skillsList.innerHTML = "";

  skills.forEach((skill, index) => {
    const div = document.createElement("div");
    div.className = "skill-tag";
    div.innerHTML = `${skill} <span onclick="removeSkill(${index})">×</span>`;
    skillsList.appendChild(div);
  });
}

function removeSkill(index) {
  skills.splice(index, 1);
  renderSkills();
}

/* VALIDATE STEP 2 (STUDENT) */
document.getElementById("submit2").onclick = () => {

  // إذا شركة → تجاهل هذا
  if(flowType === "company"){
    return;
  }

  let valid = true;

  document.querySelectorAll("#form2 input[required]").forEach(input => {
    if (!input.value) {
      input.classList.add("error");
      valid = false;
    } else {
      input.classList.remove("error");
    }
  });

  if (skills.length < 1) {
    alert("أضف مهارة واحدة على الأقل");
    return;
  }

  const pass = document.getElementById("pass").value;
  const confirm = document.getElementById("confirm").value;

  if (pass !== confirm) {
    alert("كلمة السر غير متطابقة");
    return;
  }

  if (!valid) {
    alert("عبّي كل الحقول");
    return;
  }

  showStep(3);
};

/* ================= STEP 3 (STUDENT PROJECTS) ================= */

document.getElementById("addProject").onclick = () => {

  if(flowType === "company") return;

  const title = document.getElementById("projectTitle").value.trim();
  const desc = document.getElementById("projectDesc").value.trim();
  const thumb = document.getElementById("thumbnail").files[0];
  const files = document.getElementById("files").files;
  const link = document.getElementById("projectLink").value.trim();
  const date = document.getElementById("projectDate").value;

  if (!title || !desc || !thumb || !link || !date) {
    alert("عبّي كل الحقول");
    return;
  }

  if (files.length > 10) {
    alert("حد أقصى 10 ملفات");
    return;
  }

  if (projects.length >= 3) {
    alert("مسموح فقط 3 أعمال");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {

    projects.push({
      title,
      desc,
      thumb: e.target.result,
      filesCount: files.length,
      link,
      date
    });

    renderProjects();
    resetProjectForm();
  };

  reader.readAsDataURL(thumb);
};

function renderProjects() {

  const list = document.getElementById("projectsList");
  if(!list) return;

  list.innerHTML = "";

  projects.forEach((p, index) => {

    const div = document.createElement("div");
    div.className = "project-card";

    div.innerHTML = `
      <img src="${p.thumb}" class="project-thumb">
      <div class="project-body">
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <div class="project-meta">
          <span>${p.date}</span>
          <a href="${p.link}" target="_blank">معاينة</a>
        </div>
        <div class="files-count">📁 ${p.filesCount}</div>
      </div>
      <button class="project-remove" onclick="removeProject(${index})">حذف</button>
    `;

    list.appendChild(div);
  });
}

function removeProject(index) {
  projects.splice(index, 1);
  renderProjects();
}

function resetProjectForm() {
  document.getElementById("projectTitle").value = "";
  document.getElementById("projectDesc").value = "";
  document.getElementById("thumbnail").value = "";
  document.getElementById("files").value = "";
  document.getElementById("projectLink").value = "";
  document.getElementById("projectDate").value = "";
}

/* VALIDATE STEP 3 (STUDENT) */
document.getElementById("submit3").onclick = () => {

  if(flowType === "company") return;

  if (projects.length !== 3) {
    alert("لازم تضيف 3 أعمال بالضبط");
    return;
  }

  if (!document.getElementById("confirmWork").checked) {
    alert("لازم توافق على الإقرار");
    return;
  }

  showStep(4);
};

/* ================= STEP 2 (COMPANY) ================= */

document.getElementById("submitCompany").onclick = () => {

  let valid = true;

  document.querySelectorAll("#companyForm input").forEach(input => {
    if(!input.value){
      input.classList.add("error");
      valid = false;
    } else {
      input.classList.remove("error");
    }
  });

  if(!valid){
    alert("عبّي كل البيانات");
    return;
  }

  showStep(3);
};

/* ================= STEP 3 (COMPANY) ================= */

document.getElementById("finishCompany").onclick = () => {

  const source = document.getElementById("source").value;

  if(!source){
    alert("اختر كيف تعرفت علينا");
    return;
  }

  showSuccess();
};

/* ================= STEP 4 (STUDENT REVIEW) ================= */

function loadReview() {

  document.getElementById("reviewType").textContent =
    selectedType === "student" ? "طالب" : "شركة";

  const skillsBox = document.getElementById("reviewSkills");
  skillsBox.innerHTML = "";

  skills.forEach(skill => {
    const span = document.createElement("span");
    span.textContent = skill;
    skillsBox.appendChild(span);
  });

  const projectsBox = document.getElementById("reviewProjects");
  projectsBox.innerHTML = "";

  projects.forEach(p => {

    const div = document.createElement("div");
    div.className = "review-project";

    div.innerHTML = `
      <img src="${p.thumb}">
      <div>
        <strong>${p.title}</strong>
        <p>${p.date}</p>
      </div>
    `;

    projectsBox.appendChild(div);
  });
}

/* ================= SUCCESS ================= */

function showSuccess(){
  document.querySelector(".container").style.display = "none";
  document.getElementById("successBox").style.display = "flex";
}

document.getElementById("finishBtn").onclick = () => {
  showSuccess();
};