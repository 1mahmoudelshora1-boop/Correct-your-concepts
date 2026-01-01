// Question interactive
function checkAnswer(ans) {
  const result = document.getElementById("result");
  if(ans === true){
    result.innerHTML = "✅ إجابة صحيحة!";
    result.style.color = "green";
  } else {
    result.innerHTML = "❌ إجابة خاطئة!";
    result.style.color = "red";
  }
}
