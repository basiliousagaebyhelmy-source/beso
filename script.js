// تحديث السنة تلقائيًا
document.getElementById("year1").textContent = new Date().getFullYear();
document.getElementById("year2").textContent = new Date().getFullYear();

// التبديل بين الصفحتين
const homePage = document.getElementById("home");
const messagePage = document.getElementById("message");

document.getElementById("goToMessage").addEventListener("click", () => {
  homePage.classList.remove("active");
  messagePage.classList.add("active");
});

document.getElementById("backHome").addEventListener("click", () => {
  messagePage.classList.remove("active");
  homePage.classList.add("active");
});

// تشغيل الصوت الترحيبي عند فتح الصفحة
window.addEventListener("load", () => {
  const audio = document.getElementById("welcomeSound");
  audio.volume = 0.4;
  audio.play().catch(() => {
    console.log("Auto-play blocked — user must interact first");
  });
});

// حفظ الرسالة كملف نصي
document.getElementById("saveBtn").addEventListener("click", () => {
  const text =
    "لقد تم سرقة الواتس والفيس بوك والصور والايميل بواسطة البشمهندس باسيليوس";
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "basilious-message.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
