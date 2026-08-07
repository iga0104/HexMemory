async function login() {


    // ============================
    // User Selection
    // ============================


    const username =
    document.getElementById("username").value;



    let keyPath = "";
    let redirect = "";



    // ============================
    // Permission Database
    // ============================


    if(username === "Administrator"){

        keyPath =
        "System/keys/Administrator.key";

        redirect =
        "ADMIN.html";

    }


    else if(username === "Debugger"){

        keyPath =
        "System/keys/debugger.key";

        redirect =
        "DEBUGGER.html";

    }


    else if(username === "ServerAdmin"){

        keyPath =
        "System/keys/serveradmin.key";

        redirect =
        "SERVER_ADMIN.html";

    }



    // ============================
    // Load Key File
    // ============================


    const response =
    await fetch(keyPath);


    const encrypted =
    (await response.text()).trim();



    // ============================
    // Decode Phase 1
    // String → ASCII
    // ============================


    let ascii = [];


    for(let char of encrypted){

        ascii.push(
            char.charCodeAt(0)
        );

    }



    // ============================
    // Decode Phase 2
    // ASCII → Binary
    // ============================


    let binary = [];


    for(let num of ascii){

        binary.push(
            num.toString(2)
        );

    }



    // ============================
    // Decode Phase 3
    // Binary → Decimal
    // ============================


    let decimal = [];


    for(let bin of binary){

        decimal.push(
            parseInt(bin,2)
        );

    }



    // ============================
    // Decode Phase 4
    // +7
    // ============================


    let decoded = [];


    for(let num of decimal){

        decoded.push(
            num + 7
        );

    }



    // ============================
    // Final Decode
    // Decimal → String
    // ============================


    let password = "";


    for(let num of decoded){

        password +=
        String.fromCharCode(num);

    }



    // ============================
    // Input Password
    // ============================


    const input =
    document.getElementById("password").value;



    // ============================
    // Authentication
    // ============================


    if(input === password){


        document.getElementById("log").innerHTML =

        "<br>> Access Granted" +
        "<br>> User : " + username;



        setTimeout(function(){


            location.href = redirect;


        },1000);



    }


    else{


        document.getElementById("log").innerHTML =

        "<br>> Access Denied";


    }



}

function changecmdtext() {

    //debug program
    //alert("Loaded JavaScripts");

    setTimeout(function () {

        document.getElementById("cmd").textContent = 
        "Initializing Authentication Service...";

    }, 1000);

    setTimeout(function () {

        document.getElementById("cmd").textContent = 
        "Loading Permission Database...";
        document.getElementById("log").innerHTML = 
        "> Initialization complete.";
    
    }, 2500);

    setTimeout(function () {

        document.getElementById("cmd").textContent = 
        "Starting Security Module...";
        document.getElementById("log").innerHTML += 
        "<br>> Permission Database has been loaded.";
    }, 4000);

    setTimeout(function () {

        document.getElementById("status").textContent = 
        "Status : READY";
        document.getElementById("log").innerHTML += 
        "<br>> Security module has been loaded.";
    
    }, 5500);

    setTimeout(function () {

        document.getElementById("cmd").textContent =
        "Execution completed.";
        document.getElementById("log").innerHTML += 
        "<br>> Waiting for authentication...";
        document.getElementById("password").disabled = false;
        document.getElementById("password")
        .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            login();

        }
    });

}, 7000);

}