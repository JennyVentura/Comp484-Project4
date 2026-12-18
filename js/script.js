// variables
let map; // map var to hold map
let questionNumber = 1; // what question you're on
let score = 0; // your score

// locations boxes for clicking
const firstLoc = { north: 34.2392, south: 34.2383, east: -118.5326, west: -118.5337 }; // Police Services B3 -- coordimates so that when user is clicking on map to see if correct, have to click within these bounds to be right
const secondLoc = { north: 34.2405, south: 34.2395, east: -118.5286, west: -118.5300 }; // University Library D4
const thirdLoc = { north: 34.2392, south: 34.2385, east: -118.5303, west: -118.5313 }; // Jerome Richfield Hall C3
const fourthLoc = { north: 34.2405, south: 34.2393, east: -118.5245, west: -118.5257 }; // Student Recreation Center (SRC) G4
const fifthLoc = { north: 34.2386, south: 34.2379, east: -118.5276, west: -118.5287 }; // Live Oak Hall E3


// map functions
function initMap() {
    const CSUNLib = {lat: 34.23953705948857, lng: -118.52934283045168}; // centering map on csun library because I choose buildings near it - if you try to use the whole map, it's too big gor it all to fit in, unless you're zoomed out a lot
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
          stylers: [{visibility: "off"}] // turn off visibility for building and structure names -- really this only got rid of the marker icons, i.e. p for parking, fork and knife for eatiing places, etc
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
    })
}

map.addListener("dblclick", function(event) {
  

  if(questionNumber > 5) return; // if greater than 5, stop because end


  if (questionNumber === 1) { // exactly 1?? actually maybe 1 shouldn't be here??
    checkAnswer(clicked, firstLoc, "#first");
    $("#second").show();
    questionNumber = 2;
  } else if (questionNumber == 2) { // number 2
    checkAnswer(clicked, secondLoc, "#second");
    $("#third").show();
    questionNumber = 3;
  } else if (questionNumber == 3) { // number 3
    checkAnswer(clicked, thirdLoc, "#third");
    $("#fourth").show();
    questionNumber = 4;
  } 
  else if (questionNumber == 4) { // number 4
    checkAnswer(clicked, fourthLoc, "#fifth");
    $("#fifth").show();
    questionNumber = 5;
  }
  else if (questionNumber == 2) { // number 5
    checkAnswer(clicked, secondLoc, "#second");
    $("#third").show();
    questionNumber = 3;
  }
 
});


// location function
function revealNextLocationQ() {
  questionNumber++; // 

  if (questionNumber === 1) { // exactly 1
    checkAnswer(clicked, firstLoc, "#first");
    $("#second").show();
    questionNumber = 2;
  } else if (questionNumber == 2) { // number 2
    checkAnswer(clicked, secondLoc, "#second");
    $("#third").show();
    questionNumber = 3;
  }
 

}





// function correct { if() {$().text("Wow, you got it right!")? -- turn green} else {$().text("Sorry, that wasn't quite right.")?} -- trun red }

// function score { after 5, how many they got right}


// Check if answer is correct or not
/*function checkAnswer() {

}*/


// special:

// animation
// animation affect to the map when certain conditions occur.

// timer
// timer to keep track of how fast the user completed the game correctly




// high score
// high score






//JavaScript objects,click events on an element, and how to change properties in elements
