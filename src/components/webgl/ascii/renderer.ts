import {
  BufferGeometry,
  Camera,
  Color,
  GLSL3,
  LinearSRGBColorSpace,
  Mesh,
  NearestFilter,
  NoBlending,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Spherical,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { GlyphAtlas } from './glyphAtlas';
import { CELL_FRAG, POST_FRAG, QUAD_VERT, SCENE_FRAG, SCENE_VERT } from './shaders';

const FOV = 38;
const NEAR = 0.5;
const FAR = 40;
const CAMERA_DISTANCE = 7.0;

/** Longest side of the mark in scene units, framed with generous margin inside arbitrary container aspects. */
const OBJECT_SCALE = 3.05;

/** Scene-target pixels per character cell row: enough for the six samples, far below the canvas. */
const SCENE_CELL_PX = 12;

const SAMPLES = 4;

export interface AsciiPose {
  azimuth: number;
  elevation: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  bob: number;
}

export interface GeometrySpec {
  geometry: BufferGeometry;
  modelSize: number;
}

function fullFrameMaterial(
  fragmentShader: string,
  uniforms: Record<string, { value: unknown }>,
): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: QUAD_VERT,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    blending: NoBlending,
  });
}

export class AsciiSceneRenderer {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(FOV, 1, NEAR, FAR);
  private mesh: Mesh<BufferGeometry, ShaderMaterial>;
  private orbit = new Spherical();

  private frame = new Scene();
  private frameCamera = new Camera();
  private quad: Mesh<PlaneGeometry, ShaderMaterial>;

  private sceneMaterial: ShaderMaterial;
  private cellMaterial: ShaderMaterial;
  private postMaterial: ShaderMaterial;

  private sceneTarget: WebGLRenderTarget;
  private cellTarget: WebGLRenderTarget;
  private aspect = 1;

  private constructor(
    renderer: WebGLRenderer,
    atlas: GlyphAtlas,
    spec: GeometrySpec,
    objectScale = OBJECT_SCALE,
  ) {
    this.renderer = renderer;

    this.sceneMaterial = new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader: SCENE_VERT,
      fragmentShader: SCENE_FRAG,
      uniforms: { uPaper: { value: 1 } },
    });

    this.mesh = new Mesh(spec.geometry, this.sceneMaterial);
    this.mesh.scale.setScalar(objectScale / spec.modelSize);
    // Yaw, then pitch, then roll: the order the idle rock reads most naturally in.
    this.mesh.rotation.order = 'YXZ';
    this.scene.add(this.mesh);

    this.sceneTarget = new WebGLRenderTarget(1, 1, {
      samples: SAMPLES,
      depthBuffer: true,
      stencilBuffer: false,
    });

    this.cellTarget = new WebGLRenderTarget(1, 1, {
      minFilter: NearestFilter,
      magFilter: NearestFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    });

    this.cellMaterial = fullFrameMaterial(CELL_FRAG, {
      tScene: { value: this.sceneTarget.texture },
      tShapes: { value: atlas.shapes },
      uResolution: { value: new Vector2(1, 1) },
      uCellPx: { value: new Vector2(1, 1) },
      uGlyphCount: { value: atlas.count },
    });

    this.postMaterial = fullFrameMaterial(POST_FRAG, {
      tCells: { value: this.cellTarget.texture },
      tAtlas: { value: atlas.sheet },
      uCellsPerUv: { value: new Vector2(1, 1) },
      uGrid: { value: new Vector2(1, 1) },
      uAtlasGrid: { value: atlas.grid },
      uAtlasPad: { value: atlas.pad },
      uAtlasInner: { value: atlas.inner },
      uColor: { value: new Color(1, 1, 1) },
    });

    this.quad = new Mesh(new PlaneGeometry(2, 2), this.cellMaterial);
    this.quad.frustumCulled = false;
    this.frame.add(this.quad);
  }

  static create(
    canvas: HTMLCanvasElement,
    atlas: GlyphAtlas,
    spec: GeometrySpec,
    objectScale = OBJECT_SCALE,
  ): AsciiSceneRenderer | null {
    let renderer: WebGLRenderer;

    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return null;
    }

    renderer.outputColorSpace = LinearSRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.debug.onShaderError = () => {
      throw new Error('ascii-logo: shader failed to compile');
    };

    return new AsciiSceneRenderer(renderer, atlas, spec, objectScale);
  }

  setInk(color: Color) {
    (this.postMaterial.uniforms.uColor.value as Color).copy(color);
  }

  setPaper(light: boolean) {
    this.sceneMaterial.uniforms.uPaper.value = light ? 1 : 0;
  }

  resize(width: number, height: number, dpr: number, cellWidth: number, cellHeight: number) {
    const cols = Math.max(Math.ceil(width / cellWidth), 1);
    const rows = Math.max(Math.ceil(height / cellHeight), 1);
    const scale = SCENE_CELL_PX / cellHeight;
    const sceneWidth = Math.max(Math.round(width * scale), 1);
    const sceneHeight = Math.max(Math.round(height * scale), 1);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    this.sceneTarget.setSize(sceneWidth, sceneHeight);
    this.cellTarget.setSize(cols, rows);

    this.aspect = sceneWidth / Math.max(sceneHeight, 1);
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();

    (this.cellMaterial.uniforms.uResolution.value as Vector2).set(sceneWidth, sceneHeight);
    (this.cellMaterial.uniforms.uCellPx.value as Vector2).set(cellWidth * scale, cellHeight * scale);
    (this.postMaterial.uniforms.uCellsPerUv.value as Vector2).set(
      width / cellWidth,
      height / cellHeight,
    );
    (this.postMaterial.uniforms.uGrid.value as Vector2).set(cols, rows);
  }

  render(pose: AsciiPose) {
    const renderer = this.renderer;

    const distance = this.aspect < 1 ? CAMERA_DISTANCE / this.aspect : CAMERA_DISTANCE;
    this.orbit.set(distance, Math.PI / 2 - pose.elevation, pose.azimuth);
    this.camera.position.setFromSpherical(this.orbit);
    this.camera.lookAt(0, 0, 0);

    this.mesh.rotation.set(pose.rotateX, pose.rotateY, pose.rotateZ);
    this.mesh.position.y = pose.bob;

    renderer.setRenderTarget(this.sceneTarget);
    renderer.render(this.scene, this.camera);

    this.quad.material = this.cellMaterial;
    renderer.setRenderTarget(this.cellTarget);
    renderer.render(this.frame, this.frameCamera);

    this.quad.material = this.postMaterial;
    renderer.setRenderTarget(null);
    renderer.render(this.frame, this.frameCamera);
  }

  destroy() {
    this.sceneTarget.dispose();
    this.cellTarget.dispose();
    this.mesh.geometry.dispose();
    this.sceneMaterial.dispose();
    this.quad.geometry.dispose();
    this.cellMaterial.dispose();
    this.postMaterial.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

