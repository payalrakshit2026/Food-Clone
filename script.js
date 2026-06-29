
  const video = document.getElementById("myVideo");
  const playBtn = document.getElementById("playBtn");

  playBtn.addEventListener("click", function() {
   
    video.play();
    
    playBtn.style.display = "none";
    
    video.setAttribute("controls", "true"); 
    
  });