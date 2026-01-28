function minMax(arr) {
    // Find minimum using Math.min with spread operator
    const min = Math.min(...arr);
    // Find maximum using Math.max with spread operator
    const max = Math.max(...arr);
    // Return as array [min, max]
    return [min, max];
}