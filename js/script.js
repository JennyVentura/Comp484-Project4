//$(function() {

//})

//function revealLocationQ(e) {
    //e.preventDefaukt();
    //$("#first").toggle(??) {}

    // $("#second") {}

    // $("#third") {}

    // $("#fourth") {}

    // $("#fifth") {}
//}





// locations functions
//??.onclick = reveal;

// $(".location") {}

// function correct { if() {$().text("Wow, you got it right!")? -- turn green} else {$().text("Sorry, that wasn't quite right.")?} -- trun red }

// function score { after 5, how many they got right}





// map functions
function initMap() {
    const CSUNLib = {lat: 34.23953705948857, lng: -118.52934283045168}; // centering map on csun library because I choose buildings near it - if you try to use the whole map, it's too big gor it all to fit in, unless you're zoomed out a lot
    var map = new google.maps.Map($("#map")[0], { // [0] added to stop api from having a fit that I'm using Jquery - [0] unwraps first item inside JQuery object of map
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


// special:

// animation
// animation affect to the map when certain conditions occur.

// timer
// timer to keep track of how fast the user completed the game correctly




// high score
// high score






//JavaScript objects,click events on an element, and how to change properties in elements
