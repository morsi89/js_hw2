/*Name this external file gallery.js*/
var defaultAlttext = "Hover over or tab to an image below to display it here.";

function TabFocus() {
  console.log("onload ellenorzes");
  var images = document.querySelectorAll(".preview_flex img");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
}}

function upDate(previewPic){

   console.log("PreviewPic update Ellenorzes: " + previewPic.alt);
   var elokep = document.getElementById("image");
   elokep.style.backgroundImage = "url('" + previewPic.src + "')";  
  elokep.innerHTML = previewPic.alt; 
  
	}

	function unDo(){
  console.log('Undo ellenorzes');
  var elokep = document.getElementById("image");
  elokep.style.backgroundImage = "url('')";
  elokep.innerHTML = defaultAlttext;
 
	}
  