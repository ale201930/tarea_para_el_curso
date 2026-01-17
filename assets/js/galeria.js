const botones = document.querySelectorAll(".btn");
const items = document.querySelectorAll(".item");

botones.forEach(btn => {
    btn.addEventListener("click", () => {
        botones.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filtro = btn.getAttribute("data-filter");

        items.forEach(item => {
            if (filtro === "all" || item.classList.contains(filtro)) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});
