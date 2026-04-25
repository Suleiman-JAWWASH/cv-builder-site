// ==========================
// جلب عناصر الإدخال من الصفحة
// ==========================
const nameInput = document.getElementById("name"); // حقل الاسم
const emailInput = document.getElementById("email"); // حقل الإيميل
const educationInput = document.getElementById("education"); // حقل التعليم
const experienceInput = document.getElementById("experience"); // حقل الخبرة
const skillsInput = document.getElementById("skills"); // حقل المهارات
const languagesInput = document.getElementById("languages"); // حقل اللغات
const imageInput = document.getElementById("image"); // رفع الصورة
const themeColorInput = document.getElementById("theme-color"); // اختيار اللون

// ==========================
// جلب عناصر العرض (Preview)
// ==========================
const previewName = document.getElementById("preview-name");
const previewEmail = document.getElementById("preview-email");
const previewEducation = document.getElementById("preview-education");
const previewExperience = document.getElementById("preview-experience");
const previewSkills = document.getElementById("preview-skills");
const previewLanguages = document.getElementById("preview-languages");
const previewImage = document.getElementById("preview-image");
const validationMessage = document.getElementById("validation-message");

// ==========================
// متغير لتخزين حالة تسجيل الدخول
// ==========================
let isLoggedIn = false;


// ==========================
// تحديث البيانات مباشرة أثناء الكتابة
// ==========================

// تحديث الاسم مباشرة
nameInput.addEventListener("input", function() {
    previewName.textContent = nameInput.value || "Your Name";
});

// تحديث الإيميل مباشرة
emailInput.addEventListener("input", function() {
    previewEmail.textContent = emailInput.value || "Your Email";
});

// تحديث التعليم مباشرة
educationInput.addEventListener("input", function() {
    previewEducation.textContent = educationInput.value || "Your Education";
});


// ==========================
// دالة لتحويل النص إلى قائمة (نقاط)
// ==========================
function updateList(input, previewElement) {
    let items = input.value.split(","); // تقسيم النص حسب الفاصلة
    previewElement.innerHTML = ""; // مسح القائمة القديمة

    items.forEach(function(item) {
        if (item.trim() !== "") { // التأكد أن النص ليس فارغ
            let li = document.createElement("li"); // إنشاء عنصر جديد
            li.textContent = item.trim(); // وضع النص
            previewElement.appendChild(li); // إضافته للقائمة
        }
    });
}

// ربط الدالة مع الحقول
experienceInput.addEventListener("input", function() {
    updateList(experienceInput, previewExperience);
});

skillsInput.addEventListener("input", function() {
    updateList(skillsInput, previewSkills);
});

languagesInput.addEventListener("input", function() {
    updateList(languagesInput, previewLanguages);
});


// ==========================
// رفع الصورة وعرضها
// ==========================
imageInput.addEventListener("change", function() {
    const file = imageInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            previewImage.src = e.target.result; // عرض الصورة
        };

        reader.readAsDataURL(file);
    }
});


// ==========================
// تغيير لون التصميم
// ==========================
themeColorInput.addEventListener("input", function() {
    const color = themeColorInput.value;

    document.querySelector("h1").style.background = color; // تغيير لون العنوان
    document.querySelector(".form-section").style.borderLeft = "5px solid " + color;
    document.querySelector(".preview-section").style.borderRight = "5px solid " + color;
    document.getElementById("download-btn").style.background = color;
    previewImage.style.border = "3px solid " + color;
});


// ==========================
// تسجيل الدخول
// ==========================
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("login-message");

    // التحقق من البيانات
    if (username === "syria" && password === "free palestine") {
        isLoggedIn = true;
        message.textContent = "Login successful";
        message.className = "success";
    } else {
        isLoggedIn = false;
        message.textContent = "Wrong username or password";
        message.className = "error";
    }
}


// ==========================
// التحقق من صحة البيانات
// ==========================
function validateForm() {
    if (nameInput.value.trim() === "") {
        validationMessage.textContent = "Please enter your name.";
        return false;
    }

    if (emailInput.value.trim() === "") {
        validationMessage.textContent = "Please enter your email.";
        return false;
    }

    if (educationInput.value.trim() === "") {
        validationMessage.textContent = "Please enter your education.";
        return false;
    }

    if (skillsInput.value.trim() === "") {
        validationMessage.textContent = "Please enter at least one skill.";
        return false;
    }

    validationMessage.textContent = "";
    return true;
}


// ==========================
// تحميل CV كـ PDF
// ==========================
function downloadPDF() {

    // التأكد من تسجيل الدخول
    if (!isLoggedIn) {
        alert("You must login first!");
        return;
    }

    // التأكد من صحة البيانات
    if (!validateForm()) {
        return;
    }

    // تحميل الملف
    const element = document.getElementById("cv");
    html2pdf().from(element).save();
}


// ==========================
// إعادة تعيين البيانات
// ==========================
function resetForm() {

    // مسح كل الحقول
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("education").value = "";
    document.getElementById("experience").value = "";
    document.getElementById("skills").value = "";
    document.getElementById("languages").value = "";
    document.getElementById("image").value = "";

    // مسح بيانات تسجيل الدخول
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("login-message").textContent = "";

    // إعادة العرض للوضع الافتراضي
    previewName.textContent = "Your Name";
    previewEmail.textContent = "Your Email";
    previewEducation.textContent = "Your Education";
    previewExperience.innerHTML = "";
    previewSkills.innerHTML = "";
    previewLanguages.innerHTML = "";
    previewImage.src = "";

    validationMessage.textContent = "";

    // إعادة حالة تسجيل الدخول
    isLoggedIn = false;
}