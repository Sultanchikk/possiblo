globalThis.bodyStudy=true;
globalThis.testFilm=true;
//#include scenes/gait417.js
// Same camera, pose clock and lighting for both sides.
const bodyView417=window.renderFrame;
const pair417=document.createElement('canvas');
pair417.width=wFilm*2;pair417.height=hFilm;
const split417=pair417.getContext('2d');
cv.removeAttribute('id');pair417.id='c';document.body.append(pair417);
window.renderFrame=t=>{
  for(let i=0;i<2;i++){
    AnimeMotionConfig.body.enabled=!!i;
    bodyView417(t);
    split417.drawImage(cv,i*wFilm,0);
  }
};
