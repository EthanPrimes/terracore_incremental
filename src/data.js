const RESOURCES = [
    { id: "uranium", label: "Uranium"},
    { id: "core_temp_c", label: "Temperature"},
];

const ACTIONS = [
    { id: "burn-uranium", label: "Burn Uranium", description: "burn uranium to heat the core", effect: { uranium: -1, core_temp_c: 100 }}
];
