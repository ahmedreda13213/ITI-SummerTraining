var bar = document.getElementById("bar");
    var percentText = document.getElementById("percentText");
    var value = 0;

    setInterval(function () {
      value += 1;
      if (value > 100) value = 0;

      bar.value = value; 
      percentText.textContent = value + "%";
    }, 100);