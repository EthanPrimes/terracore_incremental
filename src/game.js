const state = {
    position: "cave",
    time: 0,
    core_temp_decrease: 1,
    resources: {
        uranium: 100,
        core_temp_c: 100,
    },
};

function tick() {
    state.time += 1;
    state.resources.core_temp_c -= state.core_temp_decrease;
    render();
}

setInterval(function() {
    tick();
    render();
}, 1000);
