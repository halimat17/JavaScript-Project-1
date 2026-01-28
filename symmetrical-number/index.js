function isSymmetrical(num) {
    // Convert number to string
    const str = num.toString();
    
    // Reverse the string
    const reversed = str.split('').reverse().join('');
    
    // Check if original equals reversed
    return str === reversed;
}