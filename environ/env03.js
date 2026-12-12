let environmentTitle = "Stack's Alley";

let environmentElements = ["clouds", "spray paint can", "paint bucket", "moon", "gas mask"];

let mainEntity = {
    name: "Stack",
    type: "ghost",
    mood: "whimsical",
    favoriteFood: "souls",
    isMoving: true,
    favoriteElement: environmentElements[1]
};

//Tells user what the image is called for spraycan when clicked
$("#spraycan").click(function () {

    let message = "<p>" + environmentElements[1] + ".</p>";
    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
    console.log(currentMood);
});

//Tells user what the image is called for paint bucket when clicked
$("#paint-bucket").click(function () {

    let message = "<p>" + environmentElements[2] + ".</p>";
    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
    console.log(currentMood);
});

//Tells user what the image is called for gas mask when clicked
$("#gasmask").click(function () {

    let message = "<p>" + environmentElements[4] + ".</p>";
    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
    console.log(currentMood);
});