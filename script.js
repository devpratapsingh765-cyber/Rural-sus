function calculateResult() {
  let interest = document.getElementById("interest").value;
  let skill = document.getElementById("skill").value;
  let work = document.getElementById("work").value;

  let resultText = "";

  if (interest === "tech" && skill === "logic") {
    resultText = "Recommended Career: Software Developer or Data Analyst.";
  } 
  else if (interest === "art" && skill === "creativity") {
    resultText = "Recommended Career: Graphic Designer or UI/UX Designer.";
  } 
  else if (interest === "business" && skill === "communication") {
    resultText = "Recommended Career: Marketing Manager or Business Analyst.";
  } 
  else {
    resultText = "Recommended Career: Project Manager or Multidisciplinary Role.";
  }

  if (work === "remote") {
    resultText += " Remote-friendly roles suit you best.";
  }

  document.getElementById("result").innerText = resultText;
}
