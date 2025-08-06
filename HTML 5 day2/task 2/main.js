  var canvas = document.getElementById("myCanvas");
  var context = canvas.getContext("2d");
  var colorPicker = document.getElementById("colorPicker");

  function drawCircles() {
    var color = colorPicker.value;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < 40; i++) {
      var x = Math.random() * canvas.width;
      var y = Math.random() * canvas.height;
      var r = 10 + Math.random() * 10;

      context.beginPath();
      context.arc(x, y, r, 0, Math.PI * 2);
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.stroke();
    }
  }
 drawCircles();
 