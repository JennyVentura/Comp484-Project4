// variables
let map; // map var to hold map
let questionNumber = 1; // what question you're on
let score = 0; // your score

// locations boxes for clicking
const firstLoc = { north: 34.2392, south: 34.2383, east: -118.5326, west: -118.5337 }; // Police Services B3 -- coordinates so that when user is clicking on map to see if correct, have to click within these bounds to be right
const secondLoc = { north: 34.2405, south: 34.2395, east: -118.5286, west: -118.5300 }; // University Library D4
const thirdLoc = { north: 34.2392, south: 34.2385, east: -118.5303, west: -118.5313 }; // Jerome Richfield Hall C3
const fourthLoc = { north: 34.2405, south: 34.2393, east: -118.5245, west: -118.5257 }; // Student Recreation Center (SRC) G4
const fifthLoc = { north: 34.2386, south: 34.2379, east: -118.5276, west: -118.5287 }; // Live Oak Hall E3


// map functions
function initMap() {
  const CSUNLib = {lat: 34.23953705948857, lng: -118.52934283045168}; // centering map on csun library because I chose buildings near it - if you try to use the whole map, it's too big for it all to fit in, unless you're zoomed out a lot
  map = new google.maps.Map($("#map")[0], { // [0] added to stop api from having a fit that I'm using Jquery - [0] unwraps first item inside JQuery object of map
    zoom: 17, // zoom 0 is the world, the higher the number the more zoomed in you are
    center: CSUNLib, // using the center I created
    zoomControl: false, // user can't zoom in or out
    gestureHandling: "none", // user can't move map around using gestures
    disableDoubleClickZoom: true, // double click to zoom disabled
    disableDefaultUI: true, // all user interface items gone = buttons, etc
    styles: [ // we don't want them knowing where they are on the map, or it defeats the purpose of the game, so I got rid of the building / street names and markers
      {
        featureType: "poi",
        elementType: "labels",
        stylers: [{visibility: "off"}] // turn off visibility for building and structure names -- really this only got rid of the marker icons, i.e. p for parking, fork and knife for eating places, etc
      },
      {
        elementType: "labels.text",
        stylers: [{ visibility: "off" }] // turns off stubborn building names that stayed even with the above off, this basically just deletes all text
      },
      {
        featureType: "transit",
        elementType: "labels",
        stylers: [{visibility: "off"}] // turn off visibility for transit routes / markers
      }
    ]
  });

  map.addListener("dblclick", function(event) { // event listener for double clicks, calls checkAnswer to see if correct or not
  
    if(questionNumber > 5) return; // if greater than 5, stop because end

    const clickedOn = event.latLng; // event.latLng from GMaps JS Api and used when sees a click / double click

    if (questionNumber === 1) { // exactly 1
      checkAnswer(clickedOn, firstLoc, "#first"); // call to checkAnswer to see if correct or not
    } else if (questionNumber === 2) { // number 2
      checkAnswer(clickedOn, secondLoc, "#second"); // if number is 2, check on answer after the double click event, if not === 2, then move to check next q
    } else if (questionNumber === 3) { // number 3
      checkAnswer(clickedOn, thirdLoc, "#third");
    } else if (questionNumber === 4) { // number 4
      checkAnswer(clickedOn, fourthLoc, "#fourth");
    } else if (questionNumber === 5) { // number 5
      checkAnswer(clickedOn, fifthLoc, "#fifth");
    }

    revealNextLocationQ(); // call to reveal next question
  });
}


// location function
function revealNextLocationQ() {
  questionNumber++; // when call to this function is made, the number count goes up by 1

  if (questionNumber === 2) { // exactly 2, can't be 1 again like before because when called, this makes questionNumber go up by one, and it started at 1
    $("#second").show();
  } else if (questionNumber == 3) { // number 3
    $("#third").show();
  } else if (questionNumber == 4) { // number 4
    $("#fourth").show();
  } else if (questionNumber == 5) { // number 5
    $("#fifth").show();
  } else { // finshed locations 1 - 5, so reveal score out of 5
    $(".results").text("You got " + score + " out of 5.");

    // Special / extra functionality

    // Confetti and success audio for scores 3/5-5/5
    if(score >= 3) { // if score if equal to or greater than 3
      const success = new Audio("audio/meldix-success-340660.mp3"); /* Downloaded audio */
      success.play(); // play the audio, lags slightly

      confetti({ // confetti from library, below is settings from the library for it
        particleCount: 300, // how much confetti
        spread: 100, // how far out it goes
        origin: {x: 0.5, y: 0.5} // where it orginates from - here it comes from the middle of the screen
      });
    } else { // Sad trumpet sound for scores 0/5-2/5
      const sadTrumpet = new Audio("audio/freesound-community-wah-wah-sad-trombone-6347.mp3");
      sadTrumpet.play();
    }
  }
}


// Check if answer is correct or not
function checkAnswer(clickedOn, bounds, sectionSelector) { // takes in user's double click, the bounds of the locations, and the location question we're on and checks if the user clicked onto the correct place within bounds
  const targetArea = new google.maps.LatLngBounds( // makes a GMaps boundary you can use .contains() on to see if the user click inside of that boundary and is correct or not
    {lat: bounds.south, lng: bounds.west}, // bottom-left of rectangle around building for user to clcik into
    {lat: bounds.north, lng: bounds.east} // top-right of rectangle around building for user to click into
  );

  const correct = targetArea.contains(clickedOn); // correct if user clicked within target area

  const color = correct ? "green" : "red"; // the color of rectangle around building is green if correct is true, and red if false

  new google.maps.Rectangle({ // use built in shape object to draw a box around the buildings
    strokeColor: color, // change color of outer border-line
    strokeOpacity: 0.9, // opacity = how solid it is (the border-line)
    strokeWeight: 2, // thickness of border
    fillColor: color, // the color within the box
    fillOpacity: 0.4, // tranceparency of inside shading
    map: map, // map we're doing the above on
    bounds: bounds // boundaries of the buildings for users to click inside of, which are getting these edits
  });

  if(correct) { // if correct
    score++; // score goes up because it's correct (so this answer gets added to your score)
    $(sectionSelector + " .answer").text("Wow, you got it right!").css("color", "green"); // let them know correct and color of text is green
  } else { // not correct
    $(sectionSelector + " .answer").text("Sorry, that wasn't quite right.").css("color", "red"); // let them know incorrect and color of text is red
  }
}
