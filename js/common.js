// 自动高亮当前导航
const navLinks = document.querySelectorAll(".main-nav a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const href = link.getAttribute("href").replace("./", "");
  if (href === currentPage) {
    link.classList.add("active");
  }
});

// 自动更新页脚年份
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
