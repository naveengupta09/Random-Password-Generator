 const passwordBox = document.getElementById("password");
        const length = 12;

        const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowerCase = "abcdefghijklmnopqrstuvwxyz";
        const number = "0123456789";
        const symbol = "@#$%^&*()_+~|}{[]<>/-=";

function createPassword() {
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random() * number.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];

    const allChars = upperCase + lowerCase + number + symbol;

    while (length > password.length) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    passwordBox.value = password;
}

function copyPassword() {
    if (passwordBox.value) {
        passwordBox.select();
        passwordBox.setSelectionRange(0, 99999); // For mobile devices
               
        // Modern way to copy
        navigator.clipboard.writeText(passwordBox.value).then(() => {
            alert("Password copied to clipboard!");
        }).catch(() => {
        // Fallback for older browsers
            document.execCommand("copy");
                alert("Password copied to clipboard!");
        });
    }
}