const input = document.getElementById("yoz");
const chat = document.getElementById("chat");
const sendBtn = document.getElementById("sendBot");

function addMessage(text, type = "bot") {
    const div = document.createElement("div");
    div.className = type;
    div.innerText = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function openRegisterForm(team) {

    const old = document.querySelector(".registerBox");
    if (old) old.remove();

    const box = document.createElement("div");
    box.className = "registerBox";

    box.innerHTML = `
    <div class="registerContent">
        <h2>${team} TEAMga qo'shilish</h2>

        <input id="fullname" placeholder="To'liq Ism">
        <input id="age" type="number" placeholder="Yosh">
        <input id="youtube" placeholder="YouTube link">
        <input id="telegram" placeholder="Telegram lichkangiz (@username)">
        <input id="address" placeholder="Manzil">

        ${team === "WIBE"
            ? '<input type="file" id="photo">'
            : '<input id="commit" placeholder="Biz bilan oxirgacha bo\'lasizmi?">'
        }

        <button id="submit">Jo\'natish</button>
        <button id="close">Yopish</button>
    </div>
    `;

    document.body.appendChild(box);

    document.getElementById("close").onclick = () => box.remove();

    document.getElementById("submit").onclick = async () => {

        const fullname = document.getElementById("fullname").value.trim();
        const age = document.getElementById("age").value.trim();
        const youtube = document.getElementById("youtube").value.trim();
        const telegram = document.getElementById("telegram").value.trim();
        const address = document.getElementById("address").value.trim();

        if (!fullname || !age || !youtube || !telegram || !address) {
            alert("Barcha maydonlarni to'liq to'ldiring ❗");
            return;
        }

        if (team === "WIBE") {
            const photo = document.getElementById("photo").files[0];
            if (!photo) {
                alert("Rasmingizni tanlang ❗");
                return;
            }
        }

        if (team === "LEDIX") {
            const commit = document.getElementById("commit").value.trim();
            if (!commit) {
                alert("Savolga javob yozing ❗");
                return;
            }
        }

        const formData = new FormData();
        formData.append("fullname", fullname);
        formData.append("age", age);
        formData.append("youtube", youtube);
        formData.append("telegram", telegram);
        formData.append("address", address);
        formData.append("team", team);

        if (team === "WIBE") {
            formData.append("photo", document.getElementById("photo").files[0]);
        } else {
            formData.append("commit", document.getElementById("commit").value.trim());
        }

        const res = await fetch("/register", {
            method: "POST",
            body: formData
        });

        if (res.ok) {
            alert("Yuborildi ✅");
            box.remove();
        } else {
            alert("Xatolik ❌");
        }
    };
}

function botLogic(msg) {

    msg = msg.toLowerCase();

    if (msg === "salom") {
        addMessage("Assalomu alekum!\nWIBE TEAM - /wibe\nLEDIX TEAM - /ledix");
    }
    else if (msg === "/wibe") {
        addMessage("WIBE TEAMNI tanladingiz.\nRo'yxatdan o'tish: /wregister");
    }
    else if (msg === "/ledix") {
        addMessage("LEDIX TEAMNI tanladingiz.\nRo'yxatdan o'tish: /lregister");
    }
    else if (msg === "/wregister") {
        openRegisterForm("WIBE");
    }
    else if (msg === "/lregister") {
        openRegisterForm("LEDIX");
    }
    else {
        addMessage("Noto'g'ri buyruq ❌");
    }
}

sendBtn.onclick = () => {
    const msg = input.value.trim();
    if (!msg) return;
    addMessage(msg, "user");
    botLogic(msg);
    input.value = "";
};

input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendBtn.click();
});