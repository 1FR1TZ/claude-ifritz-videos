import { THREE, scene, camera, applyLight, renderFrame as rf, drawActors, grade } from './engine.js';
import { updateWorld } from './world.js';
import { state, LIGHTS } from './story.js';
window.renderFrame = (fn) => {
  const f = fn < 510 ? fn * 0.9 : fn - 51; // the first 15.3 s of narration were slowed to 90 %
  const s = state(f);
  applyLight(LIGHTS[s.light], s.center);
  updateWorld(s.set, s.world, f);
  const c = s.cam;
  camera.fov = c.fov; camera.updateProjectionMatrix();
  camera.position.set(...c.pos); camera.up.set(0, 1, 0); camera.lookAt(...c.look);
  camera.rotateZ(c.roll); camera.updateMatrixWorld();
  drawActors(s.actors);
  const gr = s.grade;
  grade.sat.value = gr.sat; grade.vig.value = gr.vig; grade.flash.value = gr.flash; grade.fade.value = gr.fade;
  grade.tint.value.set(gr.tint); grade.tintAmt.value = gr.tintAmt;
  return rf();
};
window.ready = true;
