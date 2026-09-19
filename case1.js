
function submit() {
    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');
    let q3 = document.querySelector('input[name="q3"]:checked');

    let nb = 0;

    if (q1 && q2 && q3) {

        // CASE 1 CORRECT ANSWERS
        if (q1.value === "4") nb++;
        if (q2.value === "1") nb++;
        if (q3.value === "1") nb++;

        document.getElementById("overlay").style.display = "block";

        if (nb === 3) {
            av.innerText = "Congrats!🎉";
            note.innerText = "You solved the case successfully👏👏";
            back.innerText = "solve another case";
            back.onclick = anOtherCase;
            const investigatorId = localStorage.getItem("investigator_id");
            const caseId = 1;

            console.log("investigator_id:", investigatorId);  // ← est-ce null ?
            console.log("case_id:", caseId);
            submitCase(1);
        } else {
            av.innerText = "Oops!!!🙁";
            note.innerHTML = "You have only " + nb + " correct question(s) ⚠️,<br>revisit the witness statements and the evidence locker";
            back.innerText = "back to the case";
            back.onclick = closePopup;
        }
    } else {
        alert("Please answer all questions!");
    }
}
async function submitCase(caseId) {
    const name = localStorage.getItem("detectiveName");

    if (!name) {
        alert("You are not logged in!");
        return;
    }

    // Récupère l'ID automatiquement via le nom
    const investigatorRes = await fetch(`api/getInvestigator.php?name=${encodeURIComponent(name)}`);
    const investigatorData = await investigatorRes.json();

    if (!investigatorData.success) {
        console.error("Detective not found:", investigatorData.message);
        return;
    }

    fetch("api/caseSolved.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            investigator_id: investigatorData.investigator_id,
            case_id: caseId
        })
    })
    .then(res => res.json())
    .then(data => console.log("✅", data))
    .catch(err => console.error("❌", err));
}
function closePopup() {
    document.getElementById("overlay").style.display = "none";
}

function anOtherCase() {
    window.location.href = "page3.html"; // back to cases list
}