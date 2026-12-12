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

function askSeason() {
    let userSeason = prompt("What Season Is It? Choose: spring, summer, autumn, or winter");

    if (userSeason == "summer") {
        $("body").css("background-image", "url('summer-bg.jpeg')");
    }
    else if (userSeason == "winter") {
        $("body").css("background-image", "url('snowy-bg.avif')");
    }
    else if (userSeason == "autumn") {
        $("body").css("background-image", "url('fall-bg.jpeg')");
    }
    else if (userSeason == "spring") {
        $("body").css("background-image", "url('spring-bg.jpeg')");
    }
}

$(document).ready(function() {
    $("#spraycan").click(function () {
        let message = "<p>" + environmentElements[1] + ".</p>";
        $("#output").html(message);
    });

    $("#paint-bucket").click(function () {
        let message = "<p>" + environmentElements[2] + ".</p>";
        $("#output").html(message);
    });

    $("#gasmask").click(function () {
        let message = "<p>" + environmentElements[4] + ".</p>";
        $("#output").html(message);
    });

    $("#bad-button").click(function () {
        askSeason();
    });

    // Hover effect for #can
    $("#can").css("transition", "transform 0.3s ease");

    $("#can").hover(
        function() {
            $(this).css("transform", "scale(1.2)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

    // Hover effect for #bucket
    $("#bucket").css("transition", "transform 0.3s ease");

    $("#bucket").hover(
        function() {
            $(this).css("transform", "scale(1.2)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

    // Hover effect for #gas-mask
    $("#gas-mask").css("transition", "transform 0.3s ease");

    $("#gas-mask").hover(
        function() {
            $(this).css("transform", "scale(1.2)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

    // Hover effect for #STACK
    $("#STACK").css("transition", "transform 0.3s ease");

    $("#STACK").hover(
        function() {
            $(this).css("transform", "scale(1.2)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );
});

