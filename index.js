function form_validation(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if(username === "" || password === ""){
        alert("Username and Password cannot be empty.");
        return false;
    }
    const passwordLength = password.length;
    if(passwordLength < 8){
        alert("Password must be at least 8 characters long.");
        return false;
    }
    const hasLetter = /[A-Za-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);
   if(!hasLetter || !hasNumber || !hasSymbol){
        alert("Password must contain: a letter, and a symbol");
        return false;
    }
   window.location.href = "https://haniyamunawar-portfolio.netlify.app/";
    return false;
}