function hello() {

alert("ボタンが押された")



}

function startSystem() {

    document.getElementById("status").textContent =
    "システム起動中...";

    document.getElementById("status").style.color = "#00ff99";

}

function boot() {

    document.getElementById("status").textContent =
    "HEXMemory is Booting...";

    setTimeout(function(){

        document.getElementById("status").textContent =
        "Complete";

    },3000);

    setTimeout(function(){
        
        window.location.href = "index.html"
    
},4000);

function checkpass() {

    // 入力されたパスワードを変数に保存
    let password =
    document.getElementById("password").value;

    // 正しいパスワード（定数）
    const ADMIN_PASSWORD = "260720";

    // 判定
    if (password === ADMIN_PASSWORD) {

        alert("ACCESS GRANTED");

        setTimeout(function(){

            


        })

    } else {

        alert("ACCESS DENIED");

    }

}

}