// function a(){
//    function b(){
//     console.log(myvar);//2
//    }
//    console.log(myvar);//undifined
//    var myvar = 2;
//    b();
// }
// a();
// console.log(myvar);//error







// function add (){
//     var sum = 0;
//     for(var i = 0 ; i < arguments.length ;i++){
//        sum += arguments[i] ;
//     }
//     return sum;  

// }
// console.log(add(5 , 6,6));

//  function num (x,y) {
    // if( x != "number" ||  y != "number"){
    //   throw new Error ("it must two number");
    // }
    // if(arguments.length !=2){
    //    throw new Error ("it must two number");
    // }

//      return x + y;
    

//  }
//  console.log(num(5 , 6,5));

//  var obj = {
//      width : 100,
//      height :100,

//      area : function(){
//        return this.width * this.height
//      },
//      perimeter : function(){
//      return  2 * (this.width + this.height)
//     },

//   displayinfo:function(){
//     console.log(
//       'obj width = '+ this.width ,
//       'obj height =  ' + this.height,
//       'obj area = ' + this.area(),
//       'obj perimeter = ' + this.perimeter(),
//     );

//   }
//  }

//  obj.displayinfo();
//  console.log(obj.area());
//  console.log(obj.perimeter());
 
 
 