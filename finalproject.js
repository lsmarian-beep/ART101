$("#resource-page").click(function () {
    
    // Tells the browser to navigate to "https://basicneeds.ucsc.edu/"
    window.location.href = "https://basicneeds.ucsc.edu/";

});

$(document).ready(function() {

  // Clicking "Make a Meal!"
  $("#to-food-page").click(function() {
    $("#main-page").hide();
    $("#drinks-page").hide();
    $("#food-page").show();
  });

  // Clicking "Make a Drink!"
  $("#to-drinks-page").click(function() {
    $("#main-page").hide();
    $("#food-page").hide();
    $("#drinks-page").show();
  });

  // Clicking any "Back to Main" button
  $(".back-btn").click(function() {
    $("#food-page").hide();
    $("#drinks-page").hide();
    $("#main-page").show();
  });

});