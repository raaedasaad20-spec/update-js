function start() {
    document.getElementById("chat").style.display = "block";
}

function reply() {
    let input = document.getElementById("userInput").value.toLowerCase();
    let output = "";

    if (input.includes("ãÑÍÈÇ")) {
        output = "ÃåáÇğ Èß ?? ßíİ ÃŞÏÑ ÃÓÇÚÏß¿";
    } else if (input.includes("ÇÓãß")) {
        output = "ÃäÇ ÇáãÓÇÚÏ ÇáĞßí ??";
    } else if (input.includes("ßíİ ÍÇáß")) {
        output = "ÃäÇ ÊãÇã! æÃäÊ¿ ??";
    } else if (input.includes("ÔßÑÇ")) {
        output = "ÇáÚİæ ??";
    } else {
        output = "ÓÄÇáß Ìãíá ?? áßä ÍÇáíÇğ ÃäÇ äÓÎÉ ÊÌÑíÈíÉ!";
    }

    document.getElementById("response").innerText = output;
}