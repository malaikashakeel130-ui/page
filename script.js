/* ==========================================
   Yeh file simple rakhi gayi hai.
   Har line ke upar comment hai jo batata hai
   ke wo line kya kaam kar rahi hai.
   ========================================== */


/* -------- Dark / Light mode ka kaam -------- */

// moon button ko dhoond kar rakh liya
let modeBtn = document.getElementById("modeBtn");

// jab modeBtn pe click ho, yeh function chalega
modeBtn.onclick = function () {
    // body pe "dark-mode" class ko toggle kar do
    // toggle ka matlab: agar class lagi hai to hata do, agar nahi lagi to laga do
    document.body.classList.toggle("dark-mode");
};


/* -------- Contact Us button ka kaam -------- */

// "Contact Us" button ko dhoond kar variable mein rakh liya
let contactBtn = document.getElementById("contactBtn");

// popup ka dark background (overlay) dhoond kar rakh liya
let overlay = document.getElementById("overlay");

// popup band karne wala (X) button dhoond kar rakh liya
let closeBtn = document.getElementById("closeBtn");

// jab contactBtn pe click ho, popup dikha do
contactBtn.onclick = function () {
    // "flex" isliye taake form screen ke center mein aaye
    overlay.style.display = "flex";
};

// jab closeBtn (X) pe click ho, popup chupa do
closeBtn.onclick = function () {
    overlay.style.display = "none";
};




/* -------- Register button ka kaam -------- */

// "Register" button ko dhoond kar rakh liya
let registerBtn = document.getElementById("registerBtn");

// jab registerBtn pe click ho, yeh function chalega
registerBtn.onclick = function () {

    // sabse pehle har input box ka andar jo likha hai, wo nikal rahe hain
    let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
   let terms = document.getElementById("terms").checked;


    // ---- Email check ----
    // agar email khali hai
    if (email === "") {
        // to error message dikha do
        document.getElementById("emailError").style.display = "block";
        // aur box ki line red kar do
        document.getElementById("email").style.border = "1px solid red";
    }
    // warna (agar email khali nahi hai)
    else {
        // error message chupa do
        document.getElementById("emailError").style.display = "none";
        // aur box ki line normal kar do
        document.getElementById("email").style.border = "1px solid #D0D5DD";
    }


    // ---- Password check ----
    if (password === "") {
        document.getElementById("passwordError").style.display = "block";
        document.getElementById("password").style.border = "1px solid red";
    }
    else {
        document.getElementById("passwordError").style.display = "none";
        document.getElementById("password").style.border = "1px solid #D0D5DD";
    }


    // ---- Confirm Password check ----
    // agar confirm password khali hai YA password se match nahi karta
    if (confirmPassword === "" || confirmPassword !== password) {
        document.getElementById("confirmError").style.display = "block";
        document.getElementById("confirmPassword").style.border = "1px solid red";
    }
    else {
        document.getElementById("confirmError").style.display = "none";
        document.getElementById("confirmPassword").style.border = "1px solid #D0D5DD";
    }


    // ---- Terms checkbox check ----
    // agar checkbox tick nahi hai
    if (terms === false) {
        document.getElementById("termsError").style.display = "block";
    }
    else {
        document.getElementById("termsError").style.display = "none";
    }


    // ---- Sab kuch sahi hai to ----
    // agar email khali nahi hai AND password khali nahi hai
    // AND confirmPassword password ke barabar hai AND terms tick hai
    if (email !== "" && password !== "" && confirmPassword === password && terms === true) {
        alert("Registered Successfully!");
        overlay.style.display = "none";
    }
};