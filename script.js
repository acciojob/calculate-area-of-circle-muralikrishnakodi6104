 function calculateArea() {
            // Get the radius from the user using the prompt() function
         let radius = parseFloat(prompt("Enter the radius of the circle:"));
		     
	        let sum;

			 sum =  Math.PI * radius * radius;
	         let x = sum.toFixed(2);
	         // console.log(sum);
			 // return sum
			 document.getElementById("result").textContent =  "The area of the circle with radius " + radius +" is "+ x;
            // write you code here and display the result to the user
           
}
calculateArea();
