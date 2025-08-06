// function displayday (date) {
//    var date = new Date()
//    console.log(date.getDay())
//    console.log(date.getFullYear());
//    console.log(date.getMonth());
//    switch (date.getDay()) {
//     case 0 : 
//     console.log("sunday");
//     break;
//     case 1 : 
//     console.log("monday");
//     break;
//     case 2 :
//     console.log("tuesday");
//     break;
//     case 3 :
//     console.log("wednesday");
//     break;
//     case 4 :
//     console.log("thursday");
//     break;
//     case 5 :
//     console.log("friday");
//     break;
//     case 6 :
//     console.log("saturday");
//     break;
    
// }
// }
// console.log(displayday("2025-7-2"));

var str = prompt("Enter date in format DD-MM-YYYY");

function displaydata(str) {
    if (str.length === 10 && str[2] === '-' && str[5] === '-') {
        var day = parseInt(str.slice(0, 2));
        var month = parseInt(str.slice(3, 5));
        var year = parseInt(str.slice(6));

    
        var dateObj = new Date(year, month , day);

    
        if (
            dateObj.getDate() === day &&
            dateObj.getMonth() === (month ) &&
            dateObj.getFullYear() === year
        ) {
            alert(dateObj.toDateString());
        } else {
            alert("Wrong Date Format");
        }
    } else {
        alert("Wrong Date Format");
    }
}

displaydata(str);



// function dataobject (year , month ,day){
//     var newdata = new Date(divion[0] , divion[1] , divion[2]) 
//     console.log(newdata)
//     return newdata
// }
displaydata(str);
// dataobject(date);
