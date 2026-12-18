// Frames are output frames. Distances are in rig units. Override individual fields per actor or action.
const AnimeMotionConfig = {
  body:{enabled:true, iterations:6, kneeReserve:.004, rootTravel:.16, shoulderTravel:.055,
    walkShift:.047,runShift:.029, shoulderLag:.36, headLag:.42, drive:.032},
  camera:{
    baseFov:50, anticipationFov:42, whipFovMax:78, punchIn:5,
    shakeFrequency:27, shakeDistance:.121, shakeDecay:7.2, rollMax:.046,
    lagStiffness:435, overshootAmount:.39, lagLimit:1.5, followGain:.68,
    fovFrequency:2.65, fovDamping:12, whipHold:1/30,
    // Shot offsets use the stage's Z-up axes. Rolls are in radians.
    overheadHeight:5.56, overheadOffset:-.06,
    heroEye:[1.21,-3.14,.16], heroFocus:[.48,0,.36],
    faceEye:[.53,-.58,.02], faceFocus:[.11,0,-.035], faceRoll:-.075,
    fistEye:[-.27,-1.22,.08], fistTarget:[8.92,0,1.33], fistBlend:.42, fistRoll:.081,
    impactEye:[9.88,-2.02,1.23], impactFocus:[9.19,0,1.28], impactRoll:-.064,
    closeupFrames:8
  },
  enabled:true, stepRate:2, intensity:1, hitStopFrames:3,
  anticipationFrames:5, recoveryFrames:5, snapPower:3.2,
  stretchFactor:.18, resetFrames:5, velocityThreshold:2.5,
  springStiffness:174, springDamping:17, springLimit:.105, springGain:.68,
  deformStrength:.042, impactCenter:[.09,0,.04], force:[-1,0,.32],
  radius:.38, falloff:1.6,
  states:{
    run:{stepRate:2,stretchFactor:.13}, idle:{stepRate:3,intensity:.66},
    catch:{stepRate:2,intensity:1.05}, throw:{stepRate:2,intensity:1.2},
    walk:{stepRate:2}, dodge:{stepRate:1}, launch:{stepRate:2},
    flight:{stepRate:1,stretchFactor:.15}, finish:{stepRate:3}
  },
  actors:{
    K:{contacts:[1.4,8.47,11.94,12.86],states:{throw:{stretchFactor:.22},dodge:{springGain:.86}}},
    C:{contacts:[1.4,8.47,9.12],springGain:.4},
    guard0:{contacts:[11.94]},guard1:{contacts:[12.86,13.6]},
    guard2:{contacts:[9.12]},guard3:{contacts:[9.12]}
  }
};
