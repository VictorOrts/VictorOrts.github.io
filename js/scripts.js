// Resalta los proyectos en los que se usó la versión de Java elegida.
(function () {
    var buttons = document.querySelectorAll(".versions button");
    var projects = document.querySelectorAll(".project");
    var status = document.querySelector(".rail-status");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            var active = button.getAttribute("aria-pressed") !== "true";
            var version = button.dataset.v;
            var names = [];

            buttons.forEach(function (b) {
                b.setAttribute("aria-pressed", String(active && b === button));
            });
            projects.forEach(function (project) {
                var match = project.dataset.java.split(" ").indexOf(version) !== -1;
                project.classList.toggle("off", active && !match);
                if (match) names.push(project.dataset.name);
            });
            status.textContent = active ? "Java " + version + ": " + names.join(", ") : "";
        });
    });
})();
