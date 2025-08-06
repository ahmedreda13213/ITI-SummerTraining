document.getElementById("openBtn").onclick = function () {
  var childWindow = window.open('', '', 'width=300,height=200, background-color : blue', );
  childWindow.document.write('<h2>This is the child window</h2>');

  setTimeout(function () {
    childWindow.close();
  }, 5000);
};
