var box = document.querySelector(".box");

box.addEventListener("click", function () {
  console.log(box);

  var clone = box.cloneNode(true);
  console.log(clone);

  var randomColor = "rgb(" + 
    Math.floor(Math.random() * 256) + "," +
    Math.floor(Math.random() * 256) + "," +
    Math.floor(Math.random() * 256) + ")";
  clone.style.backgroundColor = randomColor;
  console.log( randomColor);

  document.body.appendChild(clone);
  console.log(clone);
});
