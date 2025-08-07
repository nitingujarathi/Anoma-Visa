document.getElementById("userForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const points = document.getElementById("pointsInput").value;
  const rank = document.getElementById("rankInput").value;

  document.getElementById("cardUsernameTop").innerText = username;
  document.getElementById("points").innerText = points;
  document.getElementById("rank").innerText = "#" + rank;

  document.getElementById("formPage").style.display = "none";
  document.getElementById("cardPage").style.display = "block";
});
