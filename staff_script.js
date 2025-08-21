const patientDataDiv = document.getElementById("patientData");
const channel = new BroadcastChannel("patientFormChannel");

// ฟังก์ชันแสดงผล
function renderData(data, isFinal = false) {
  patientDataDiv.innerHTML = `
    <div class="grid grid-cols-2 gap-4">
      <div><strong>ชื่อ-นามสกุล:</strong> ${data.fullName || "-"}</div>
      <div><strong>วันเกิด:</strong> ${data.dob || "-"}</div>
      <div><strong>เพศ:</strong> ${data.gender || "-"}</div>
      <div><strong>เบอร์โทร:</strong> ${data.phone || "-"}</div>
      <div><strong>อีเมล:</strong> ${data.email || "-"}</div>
      <div><strong>ที่อยู่:</strong> ${data.address || "-"}</div>
      <div><strong>ภาษา:</strong> ${data.language || "-"}</div>
      <div><strong>สัญชาติ:</strong> ${data.nationality || "-"}</div>
      <div><strong>ผู้ติดต่อฉุกเฉิน:</strong> ${data.emergencyContact || "-"}</div>
      <div><strong>ศาสนา:</strong> ${data.religion || "-"}</div>
    </div>
    <p class="mt-4 text-sm ${isFinal ? 'text-green-600' : 'text-yellow-600'}">
      ${isFinal ? "📌 ฟอร์มถูกส่งแล้ว" : "กำลังกรอก..."}
    </p>
  `;
}

// ฟังข้อความจาก patient.html
channel.onmessage = (event) => {
  if (event.data.type === "update") {
    renderData(event.data.data, false);
  } else if (event.data.type === "submit") {
    renderData(event.data.data, true);
  }
};
