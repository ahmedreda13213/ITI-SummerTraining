 var draggedItem = null;

  function drag(event) {
    draggedItem = event.target;
  }

  function allowDrop(event) {
    event.preventDefault();
  }

  function drop(event) {
    var targetColumn = document.getElementById("target");
  
    if (event.currentTarget === targetColumn && draggedItem.parentElement.id === "source") {
      targetColumn.prepend(draggedItem);
      draggedItem.setAttribute("draggable", false); 
    }
  }