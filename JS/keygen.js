//
// HEXMemory KeyForge
// Key Generator System
// Version: 1.0
//

function generate() {


    const password =
    document.getElementById("password").value;


    let encrypted = "";


    // ============================
    // HEXMemory KeyCrypt v1.0
    // ASCII Shift Encoding
    // ============================


    for (let char of password) {


        let ascii =
        char.charCodeAt(0);


        encrypted +=
        String.fromCharCode(ascii - 7);


    }


    // ============================
    // Output Generated Key
    // ============================


    document.getElementById("output").innerHTML =

    "<br>> Generated Key:<br>" +

    encrypted;



    // ============================
    // Logging
    // ============================


    document.getElementById("log").innerHTML +=

    "<br>> Key generation completed.";


}