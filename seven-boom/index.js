function sevenBoom(arr) {
    // Convert array to string and check if it contains '7'
    if (arr.join('').includes('7')) {
        return "Boom!";
    }
    return "there is no 7 in the array";
}