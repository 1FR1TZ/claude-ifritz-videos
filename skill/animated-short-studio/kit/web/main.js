import { THREE, scene, camera, applyLight, renderFrame as rf, drawActors, grade, setPrevCam, LOOKS } from './engine.js';
import { updateWorld } from './world.js';
import { state, LIGHTS } from './story.js';
window.renderFrame = (f) => {
  const s = state(f);
  applyLight(window.LIGHTOVR ? LOOKS[window.LIGHTOVR] : LIGHTS[s.light], s.center);
  updateWorld(window.TESTSET ?? s.set, s.world, f);
  const c = s.cam;
  camera.fov = c.fov; camera.updateProjectionMatrix();
  camera.position.set(...c.pos); camera.up.set(0, 1, 0); camera.lookAt(...c.look);
  camera.rotateZ(c.roll ?? 0); camera.updateMatrixWorld();
  // motion blur from the previous frame's camera (none across a hard cut or a big jump)
  const p = f > 0 ? state(f - 1).cam : null;
  const jump = p && Math.hypot(p.pos[0] - c.pos[0], p.pos[1] - c.pos[1], p.pos[2] - c.pos[2]) > 3;
  setPrevCam(p && !jump && !s.cut ? p : null);
  drawActors(s.actors);
  const gr = s.grade;
  grade.sat.value = (gr.sat ?? 1.12) * 1.12; grade.vig.value = gr.vig ?? 0.22; grade.flash.value = gr.flash ?? 0; grade.fade.value = gr.fade ?? 0;
  grade.impact.value = gr.impact ?? 0; grade.impactCol.value.set(gr.impactCol ?? '#140810');
  grade.tint.value.set(gr.tint ?? 0); grade.tintAmt.value = gr.tintAmt ?? 0;
  grade.bloom.value = gr.bloom ?? 0.5;  // bloom touches emissive sources only (lamps, moon, fire, screens), so it stays on
  if (gr.gam !== undefined) grade.gam.value = gr.gam; if (gr.expo !== undefined) grade.expo.value = gr.expo;
  grade.dofFocus.value = s.dof ? (s.dofFocus ?? Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2])) : 0;
  return rf();
};
window.ready = true;
