function askQuestion(){

    let question =
        document.getElementById("question")
        .value.toLowerCase();

    let answer = "";

    if(question.includes("ohm")){

        answer =
        "Ohm's Law states that Voltage = Current × Resistance";

    } else {

        answer =
        "Sorry, I don't know this yet.";
    }

    document.getElementById("answer")
    .innerHTML = answer;
}
function calculateCurrent(){

    let voltage =
    Number(document.getElementById("voltage").value);

    let resistance =
    Number(document.getElementById("resistance").value);

    if(resistance == 0){
        document.getElementById("result").innerHTML =
        "Resistance cannot be zero!";
        return;
    }

    let current = voltage / resistance;

    document.getElementById("result").innerHTML =
    "Current = " + current.toFixed(2) + " A";
}
async function askQuestion() {

    let question =
    document.getElementById("question").value;

    let response = await fetch(
        "http://localhost:5500/ask",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        }
    );

    let data = await response.json();

    document.getElementById("answer").innerHTML =
    data.answer;
}