async function generateTest() {

  const requirement =
    document.getElementById("requirement").value;

  const testType =
    document.getElementById("testType").value;

  const button =
    document.querySelector("button");

  button.innerText = "Generating...";

  document.getElementById("output").innerText =
    "AI is generating response...";

  const response = await fetch(
    `/test?requirement=${requirement}&type=${testType}`
  );

  const data = await response.text();

  document.getElementById("output").innerText =
    data;

  button.innerText = "Generate Test";
}

function copyOutput() {

  const output =
    document.getElementById("output").innerText;

  navigator.clipboard.writeText(output);

  alert("Output copied!");
}