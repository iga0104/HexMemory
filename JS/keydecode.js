//
// HEXMemory Key Decoder
// Version: 1.0
//
// Compatible with HEXMemory KeyForge
//


function decodeKey(){

    alert("executing Decodekey.js");

    const encrypted =

    document.getElementById("key").value;



    let decoded = "";


    // ============================
    // HEXMemory KeyCrypt v1.0
    // Decode Process
    // ============================


    for(let char of encrypted){


    let ascii =
    char.charCodeAt(0);


    // Reverse Shift
    // -7 → +7


    decoded +=

    String.fromCharCode(ascii + 7);


}



// ============================
// Output
// ============================


document.getElementById("output").innerHTML =

"<br>> Decoded Password:<br>" +

decoded;



document.getElementById("log").innerHTML +=

"<br>> Decode completed.";

}





function changecmdtext(){



setTimeout(function(){


document.getElementById("cmd").textContent =

"Loading Encryption Database...";


},1000);




setTimeout(function(){


document.getElementById("log").innerHTML =

"> Cryptographic module loaded.";


},2500);





setTimeout(function(){


document.getElementById("cmd").textContent =

"Ready for key analysis.";


document.getElementById("log").innerHTML +=

"<br>> Waiting for HEX key.";


},4000);



}