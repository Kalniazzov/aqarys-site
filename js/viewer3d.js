/* ==========================================================================
   Interactive 3D Viewer (Three.js + Built-in WebGL GLB Fallback)
   Supports orbiting, zooming, and GLB loading (works/Untitled.blend)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  const allModels = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.models3d) || [];
  const { escapeHtml, buildMetaHtml, renderAuthorFilter } = window.SuperNature;

  const filterBar = document.getElementById("modelAuthorFilter");
  const container = document.getElementById("viewer3dContainer");
  const switcherEl = document.getElementById("modelSwitcher");
  const titleEl = document.getElementById("modelTitle");
  const metaEl = document.getElementById("modelMeta");
  const wireframeBtn = document.getElementById("viewerWireframeBtn");
  const resetBtn = document.getElementById("viewerResetBtn");

  let visibleModels = allModels;
  let selectedModel = allModels[0] || null;
  let wireframeOn = false;
  let engine = null;

  function renderSwitcher(list) {
    visibleModels = list;
    if (!switcherEl) return;
    switcherEl.innerHTML = visibleModels
      .map((m, idx) => {
        const active = selectedModel && selectedModel.id === m.id;
        return `
        <button
          type="button"
          class="model-pill${active ? " is-active" : ""}"
          data-model-index="${idx}"
          role="tab"
          aria-selected="${active ? "true" : "false"}"
        >${escapeHtml(m.title)} · ${escapeHtml(m.author)}</button>
      `;
      })
      .join("");
  }

  function updateInfoPanel(m) {
    if (!m) return;
    selectedModel = m;
    titleEl.textContent = m.title;
    metaEl.innerHTML = buildMetaHtml(m);
    document.querySelectorAll("[data-model-index]").forEach((btn) => {
      const idx = Number(btn.dataset.modelIndex);
      const active = Boolean(visibleModels[idx] && visibleModels[idx].id === m.id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  renderSwitcher(allModels);
  renderAuthorFilter(filterBar, allModels, (filtered) => {
    const keepCurrent = selectedModel && filtered.some((m) => m.id === selectedModel.id);
    if (!keepCurrent && filtered.length > 0) {
      selectedModel = filtered[0];
    }
    renderSwitcher(filtered);
    if (selectedModel) {
      updateInfoPanel(selectedModel);
      if (engine && !keepCurrent) engine.showModel(selectedModel);
    }
  });

  /* ------------------------------------------------------------------------
     Attempt Three.js ES module load first; if offline/blocked, use WebGL fallback
     ------------------------------------------------------------------------ */
  async function initThreeEngine() {
    const THREE = await import("https://esm.sh/three@0.170.0");
    const { OrbitControls } = await import("https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js");
    const { GLTFLoader } = await import("https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js");

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a34);

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(4.5, 3.4, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.2;
    controls.maxDistance = 18;

    scene.add(new THREE.AmbientLight(0xdce3ff, 1.15));
    const dir1 = new THREE.DirectionalLight(0xffffff, 1.85);
    dir1.position.set(6, 10, 7);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0x6d83ff, 0.85);
    dir2.position.set(-7, 3, -5);
    scene.add(dir2);

    const grid = new THREE.GridHelper(12, 12, 0x2f43a8, 0x162268);
    grid.position.y = -1.6;
    scene.add(grid);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    const gltfLoader = new GLTFLoader();
    let loadToken = 0;

    function clearModelRoot() {
      while (modelRoot.children.length > 0) {
        const child = modelRoot.children[0];
        modelRoot.remove(child);
        child.traverse((node) => {
          if (node.isMesh) {
            if (node.geometry) node.geometry.dispose();
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach((mat) => mat && mat.dispose && mat.dispose());
          }
        });
      }
    }

    function applyWireframe(obj) {
      if (!obj) return;
      obj.traverse((child) => {
        if (child.isMesh && child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((mat) => {
            mat.wireframe = wireframeOn;
          });
        }
      });
    }

    function fitAndCenter(obj) {
      obj.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(obj);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 3.4 / maxDim;
      obj.scale.multiplyScalar(scale);
      obj.position.sub(center.multiplyScalar(scale));
      grid.position.y = -(size.y * scale) / 2 - 0.05;
    }

    async function showModel(m) {
      const token = ++loadToken;
      clearModelRoot();
      if (!m || !m.glbPath) return;
      const gltf = await gltfLoader.loadAsync(m.glbPath);
      if (token !== loadToken) return;
      clearModelRoot();
      modelRoot.rotation.set(0, 0, 0);
      const modelScene = gltf.scene;
      fitAndCenter(modelScene);
      applyWireframe(modelScene);
      modelRoot.add(modelScene);
    }

    function resetCamera() {
      camera.position.set(4.5, 3.4, 6.2);
      controls.target.set(0, 0, 0);
      controls.update();
    }

    window.addEventListener("resize", () => {
      if (!container.clientWidth || !container.clientHeight) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });

    (function animate() {
      requestAnimationFrame(animate);
      if (modelRoot.children.length > 0 && !document.body.classList.contains("reduce-motion")) {
        modelRoot.rotation.y += 0.003;
      }
      controls.update();
      renderer.render(scene, camera);
    })();

    return {
      showModel,
      resetCamera,
      toggleWireframe: () => {
        wireframeOn = !wireframeOn;
        applyWireframe(modelRoot);
      }
    };
  }

  /* ------------------------------------------------------------------------
     Built-in Offline WebGL GLB Fallback Renderer
     ------------------------------------------------------------------------ */
  function initFallbackWebGLEngine() {
    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.innerHTML = "";
    container.appendChild(canvas);

    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) return null;

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      uniform mat4 uMVP;
      uniform mat4 uModel;
      varying vec3 vNorm;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        vNorm = mat3(uModel) * aNorm;
      }
    `;
    const fsSrc = `
      precision mediump float;
      varying vec3 vNorm;
      uniform vec3 uColor;
      void main() {
        vec3 n = normalize(vNorm);
        vec3 l1 = normalize(vec3(0.55, 0.85, 0.65));
        vec3 l2 = normalize(vec3(-0.6, 0.3, -0.5));
        float d1 = max(dot(n, l1), 0.0);
        float d2 = max(dot(n, l2), 0.0);
        vec3 col = uColor * (0.36 + 0.62 * d1) + vec3(0.35, 0.45, 0.95) * (0.28 * d2);
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aNorm = gl.getAttribLocation(prog, "aNorm");
    const uMVP = gl.getUniformLocation(prog, "uMVP");
    const uModel = gl.getUniformLocation(prog, "uModel");
    const uColor = gl.getUniformLocation(prog, "uColor");

    let yaw = 0.6;
    let pitch = 0.42;
    let zoom = 6.2;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let drawParts = [];

    function mat4Mul(a, b) {
      const out = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          out[c * 4 + r] =
            a[0 * 4 + r] * b[c * 4 + 0] +
            a[1 * 4 + r] * b[c * 4 + 1] +
            a[2 * 4 + r] * b[c * 4 + 2] +
            a[3 * 4 + r] * b[c * 4 + 3];
        }
      }
      return out;
    }

    function mat4Persp(fov, asp, near, far) {
      const f = 1 / Math.tan(fov / 2);
      const nf = 1 / (near - far);
      return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
    }

    function mat4FromTRS(t, q, s) {
      const [x, y, z, w] = q;
      const x2 = x + x, y2 = y + y, z2 = z + z;
      const xx = x * x2, xy = x * y2, xz = x * z2;
      const yy = y * y2, yz = y * z2, zz = z * z2;
      const wx = w * x2, wy = w * y2, wz = w * z2;
      return new Float32Array([
        (1 - (yy + zz)) * s[0], (xy + wz) * s[0], (xz - wy) * s[0], 0,
        (xy - wz) * s[1], (1 - (xx + zz)) * s[1], (yz + wx) * s[1], 0,
        (xz + wy) * s[2], (yz - wx) * s[2], (1 - (xx + yy)) * s[2], 0,
        t[0], t[1], t[2], 1
      ]);
    }

    function createPart(posArr, normArr, color, modelMat) {
      const pb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.bufferData(gl.ARRAY_BUFFER, posArr, gl.STATIC_DRAW);
      const nb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, nb);
      gl.bufferData(gl.ARRAY_BUFFER, normArr, gl.STATIC_DRAW);
      return { pb, nb, count: posArr.length / 3, color, modelMat };
    }

    async function loadGlbFallback(url) {
      const buf = await (await fetch(url)).arrayBuffer();
      const dv = new DataView(buf);
      const jsonLen = dv.getUint32(12, true);
      const gltf = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen)));
      const binStart = 20 + jsonLen + 8;

      const parts = [];
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

      function walk(nodeIdx, parentMat) {
        const n = gltf.nodes[nodeIdx];
        const local = n.matrix
          ? new Float32Array(n.matrix)
          : mat4FromTRS(n.translation || [0, 0, 0], n.rotation || [0, 0, 0, 1], n.scale || [1, 1, 1]);
        const world = mat4Mul(parentMat, local);
        if (n.mesh !== undefined) {
          const mesh = gltf.meshes[n.mesh];
          mesh.primitives.forEach((prim) => {
            const pAcc = gltf.accessors[prim.attributes.POSITION];
            const nAcc = gltf.accessors[prim.attributes.NORMAL];
            const pBv = gltf.bufferViews[pAcc.bufferView];
            const nBv = gltf.bufferViews[nAcc.bufferView];
            const posArr = new Float32Array(buf, binStart + pBv.byteOffset, pAcc.count * 3);
            const normArr = new Float32Array(buf, binStart + nBv.byteOffset, nAcc.count * 3);
            for (let i = 0; i < posArr.length; i += 3) {
              const x = posArr[i], y = posArr[i + 1], z = posArr[i + 2];
              const wx = world[0] * x + world[4] * y + world[8] * z + world[12];
              const wy = world[1] * x + world[5] * y + world[9] * z + world[13];
              const wz = world[2] * x + world[6] * y + world[10] * z + world[14];
              if (wx < minX) minX = wx; if (wx > maxX) maxX = wx;
              if (wy < minY) minY = wy; if (wy > maxY) maxY = wy;
              if (wz < minZ) minZ = wz; if (wz > maxZ) maxZ = wz;
            }
            const mat = gltf.materials[prim.material]?.pbrMetallicRoughness?.baseColorFactor || [0.7, 0.8, 0.9, 1];
            parts.push(createPart(posArr, normArr, [mat[0], mat[1], mat[2]], world));
          });
        }
        (n.children || []).forEach((c) => walk(c, world));
      }
      const ident = new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
      (gltf.scenes[0].nodes || []).forEach((ni) => walk(ni, ident));

      if (parts.length > 0 && isFinite(minX)) {
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const cz = (minZ + maxZ) / 2;
        const maxDim = Math.max(maxX - minX, maxY - minY, maxZ - minZ) || 1;
        const sc = 3.4 / maxDim;
        const fitMat = new Float32Array([
          sc, 0, 0, 0,
          0, sc, 0, 0,
          0, 0, sc, 0,
          -cx * sc, -cy * sc, -cz * sc, 1
        ]);
        parts.forEach((p) => {
          p.modelMat = mat4Mul(fitMat, p.modelMat);
        });
      }
      return parts;
    }

    let fallbackLoadToken = 0;

    async function showModel(m) {
      const token = ++fallbackLoadToken;
      drawParts = [];
      if (m && m.glbPath) {
        try {
          const parts = await loadGlbFallback(m.glbPath);
          if (token !== fallbackLoadToken) return;
          drawParts = parts;
        } catch (_) {}
      }
    }

    container.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("pointerup", () => { dragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.01;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - lastY) * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    container.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoom = Math.max(2.5, Math.min(18, zoom + e.deltaY * 0.005));
    }, { passive: false });

    function render() {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(300, Math.floor(rect.width * dpr));
      const h = Math.max(200, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.enable(gl.DEPTH_TEST);
      gl.clearColor(0.02, 0.04, 0.2, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      if (!dragging && !document.body.classList.contains("reduce-motion")) yaw += 0.004;

      const proj = mat4Persp(Math.PI / 4, w / h, 0.1, 100);
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const view = new Float32Array([
        cy, sp * sy, -cp * sy, 0,
        0, cp, sp, 0,
        sy, -sp * cy, cp * cy, 0,
        0, -0.6, -zoom, 1
      ]);
      const vp = mat4Mul(proj, view);

      drawParts.forEach((p) => {
        const mvp = mat4Mul(vp, p.modelMat);
        gl.uniformMatrix4fv(uMVP, false, mvp);
        gl.uniformMatrix4fv(uModel, false, p.modelMat);
        gl.uniform3fv(uColor, p.color);
        gl.bindBuffer(gl.ARRAY_BUFFER, p.pb);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, p.nb);
        gl.enableVertexAttribArray(aNorm);
        gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(wireframeOn ? gl.LINES : gl.TRIANGLES, 0, p.count);
      });

      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    return {
      showModel,
      resetCamera: () => { yaw = 0.6; pitch = 0.42; zoom = 6.2; },
      toggleWireframe: () => { wireframeOn = !wireframeOn; }
    };
  }

  if (switcherEl) {
    switcherEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-model-index]");
      if (!btn) return;
      const idx = Number(btn.dataset.modelIndex);
      const m = visibleModels[idx];
      if (!m) return;
      updateInfoPanel(m);
      if (engine) engine.showModel(m);
    });
  }

  wireframeBtn.addEventListener("click", () => {
    wireframeBtn.classList.toggle("is-active");
    if (engine) engine.toggleWireframe();
  });

  resetBtn.addEventListener("click", () => {
    if (engine) engine.resetCamera();
  });

  if (selectedModel) {
    updateInfoPanel(selectedModel);
  }

  try {
    engine = await initThreeEngine();
  } catch (_) {
    engine = initFallbackWebGLEngine();
  }

  if (selectedModel && engine) {
    engine.showModel(selectedModel);
  }
});
