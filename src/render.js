function render(place="cave") {
    renderStatus();
    renderLore();

    if (place == "cave") {
        renderCaveActions();
    } else if (place == "landscape") {
        renderLandscapeActions();
    } else if (place == "mineshaft") {
        renderMineshaftActions();
    }
}

function renderStatus() {
    const panel = document.getElementById("panel-status");
    panel.innerHTML = "";

    RESOURCES.forEach(function(resource) {
        const amount = state.resources[resource.id];
        const row = document.createElement("div");
        row.className = "resource-row";
        row.textContent = resource.label + ": " + amount;
        panel.appendChild(row);
    })
}

function renderLore() {
    //
}

function renderCaveActions() {
    //
}

function renderLandscapeActions() {
    //
}

function renderMineshaftActions() {
    //
}
