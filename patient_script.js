// Translations dictionary
const translations = {
  th: {
    formTitle: "แบบฟอร์มลงทะเบียนผู้ป่วย",
    fullName: "ชื่อ-นามสกุล",
    fullNamePh: "กรุณากรอกชื่อ-นามสกุล",
    fullNameError: "กรุณากรอกชื่อ-นามสกุล",
    dob: "วันเกิด",
    dobError: "กรุณาเลือกวันเกิด",
    gender: "เพศ",
    genderMale: "ชาย",
    genderFemale: "หญิง",
    genderError: "กรุณาเลือกเพศ",
    phone: "เบอร์โทรศัพท์",
    phonePh: "เช่น 0912345678",
    phoneError: "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (10 หลัก)",
    email: "อีเมล",
    emailPh: "เช่น example@domain.com",
    emailError: "กรุณากรอกอีเมลให้ถูกต้อง",
    address: "ที่อยู่",
    addressPh: "กรอกที่อยู่ปัจจุบัน",
    submit: "ส่งข้อมูล",
    success: "ข้อมูลถูกต้อง ระบบกำลังประมวลผล..."
  },
  en: {
    formTitle: "Patient Registration Form",
    fullName: "Full Name",
    fullNamePh: "Enter your full name",
    fullNameError: "Please enter your full name",
    dob: "Date of Birth",
    dobError: "Please select your date of birth",
    gender: "Gender",
    genderMale: "Male",
    genderFemale: "Female",
    genderError: "Please select gender",
    phone: "Phone Number",
    phonePh: "e.g. 0912345678",
    phoneError: "Please enter a valid 10-digit phone number",
    email: "Email",
    emailPh: "e.g. example@domain.com",
    emailError: "Please enter a valid email",
    address: "Address",
    addressPh: "Enter your current address",
    submit: "Submit",
    success: "Form is valid. Processing..."
  }
};

// Change language
function setLanguage(lang) {
  const t = translations[lang];

  document.getElementById("formTitle").textContent = t.formTitle;
  document.getElementById("labelFullName").innerHTML = t.fullName + ' <span class="text-red-500">*</span>';
  document.getElementById("fullName").placeholder = t.fullNamePh;
  document.getElementById("fullNameError").textContent = t.fullNameError;

  document.getElementById("labelDob").innerHTML = t.dob + ' <span class="text-red-500">*</span>';
  document.getElementById("dobError").textContent = t.dobError;

  document.getElementById("labelGender").innerHTML = t.gender + ' <span class="text-red-500">*</span>';
  document.getElementById("genderMale").textContent = t.genderMale;
  document.getElementById("genderFemale").textContent = t.genderFemale;
  document.getElementById("genderError").textContent = t.genderError;

  document.getElementById("labelPhone").innerHTML = t.phone + ' <span class="text-red-500">*</span>';
  document.getElementById("phone").placeholder = t.phonePh;
  document.getElementById("phoneError").textContent = t.phoneError;

  document.getElementById("labelEmail").textContent = t.email;
  document.getElementById("email").placeholder = t.emailPh;
  document.getElementById("emailError").textContent = t.emailError;

  document.getElementById("labelAddress").textContent = t.address;
  document.getElementById("address").placeholder = t.addressPh;

  document.getElementById("submitBtn").textContent = t.submit;
}

// Default: Thai
setLanguage("th");

// Dropdown listener
document.getElementById("languageSelect").addEventListener("change", function () {
  setLanguage(this.value);
});

// Form validation
document.getElementById("patientForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let lang = document.getElementById("languageSelect").value;
  let t = translations[lang];
  let isValid = true;

  // Full Name
  const fullName = document.getElementById("fullName").value.trim();
  if (!fullName) {
    document.getElementById("fullNameError").classList.remove("hidden");
    isValid = false;
  } else {
    document.getElementById("fullNameError").classList.add("hidden");
  }

  // DOB
  const dob = document.getElementById("dob").value;
  if (!dob) {
    document.getElementById("dobError").classList.remove("hidden");
    isValid = false;
  } else {
    document.getElementById("dobError").classList.add("hidden");
  }

  // Gender
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById("genderError").classList.remove("hidden");
    isValid = false;
  } else {
    document.getElementById("genderError").classList.add("hidden");
  }

  // Phone
  const phone = document.getElementById("phone").value.trim();
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    document.getElementById("phoneError").classList.remove("hidden");
    isValid = false;
  } else {
    document.getElementById("phoneError").classList.add("hidden");
  }

  // Email (optional)
  const email = document.getElementById("email").value.trim();
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById("emailError").classList.remove("hidden");
      isValid = false;
    } else {
      document.getElementById("emailError").classList.add("hidden");
    }
  }

  if (isValid) {
    alert(t.success);
  }
});

// Format phone number
document.getElementById("phone").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});
