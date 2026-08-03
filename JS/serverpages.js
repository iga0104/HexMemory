function editingtext() {

    setTimeout(function() {
        console.log("1st edit");
        document.getElementById("editingtext").innerHTML +=
            "<br><br>>Checking User Permission...<br>Required : Administrator<br><br>";

    }, 2000);


    setTimeout(function() {
        console.log("2nd edit");
        document.getElementById("editingtext").innerHTML +=
            ">Access Denied.<br><br>";

    }, 4000);


    setTimeout(function() {
        console.log("3rd edit");
        document.getElementById("editingtext").innerHTML +=
            ">Current User permission : Guest<br><br>";

    }, 5000);


    setTimeout(function() {
        console.log("4th edit");
        document.getElementById("editingtext").innerHTML +=
            ">Redirecting...<br>";

    }, 5500);


        setTimeout(function() {
        console.log("4th edit");
        window.location.href = "403.html";

    }, 6500);
}