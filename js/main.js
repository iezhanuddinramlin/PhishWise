
async function loadComponent(elementId, filePath) {
    const response = await fetch(filePath);
    const content = await response.text();

    document.getElementById(elementId).innerHTML = content;
}

loadComponent("navbar-placeholder", "templates/nav.html");
loadComponent("footer-placeholder", "templates/footer.html");
