import { THREE, scene, camera, applyLight, renderFrame as rf, drawActors, grade } from './engine.js';
import { updateWorld } from './world.js';
import { state, LIGHTS } from './story.js';
window.renderFrame = (f) => {
  const s = state(f);
  applyLight(LIGHTS[s.light], s.center);
  updateWorld(window.TESTSET ?? s.set, s.world, f);
  const c = s.cam;
  camera.fov = c.fov; camera.updateProjectionMatrix();
  camera.position.set(...c.pos); camera.up.set(0, 1, 0); camera.lookAt(...c.look);
  camera.rotateZ(c.roll); camera.updateMatrixWorld();
  drawActors(s.actors);
  const gr = s.grade;
  grade.sat.value = gr.sat; grade.vig.value = gr.vig; grade.flash.value = gr.flash; grade.fade.value = gr.fade;
  grade.tint.value.set(gr.tint); grade.tintAmt.value = gr.tintAmt;
  grade.bloom.value = gr.bloom ?? 0; // bloom only where a shot asks for it (fire, magic); off by default
  grade.dofFocus.value = s.dof ? (s.dofFocus ?? Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2])) : 0;
  return rf();
};
window.ready = true;
