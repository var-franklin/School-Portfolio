var video = document.querySelectorAll('.video');

video.forEach(function(video) {
  video.addEventListener('mouseover', function() {
    video.play();
  });

  video.addEventListener('mouseout', function() {
    video.pause();
  });
});