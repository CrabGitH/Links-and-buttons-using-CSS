// Плавне прокручування до розділу
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if(section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// JS функція для кнопки
function showAlert() {
    alert("JS-функція успішно запущена! ⚡");
}
