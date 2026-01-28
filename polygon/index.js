function sumPolygon(n) {
    // Ensure n is integer and greater than 2
    if (n <= 2 || !Number.isInteger(n)) {
        return "Invalid input: n must be an integer greater than 2";
    }
    return (n - 2) * 180;
}