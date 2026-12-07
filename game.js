
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// =====================================================
// MYSTERYREALM - COMPLETE ESCAPE VERSION
// =====================================================

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x393027);
scene.fog = new THREE.Fog(0x393027, 45, 100);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    75, window.innerWidth / window.innerHeight, 0.1, 150
);
camera.position.set(0, 1.7, 5.5);
camera.rotation.order = 'YXZ';

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = false;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.6;
document.getElementById('game-container').appendChild(renderer.domElement);

// MATERIALS
const wood = new THREE.MeshStandardMaterial({ color: 0x70452b, roughness: 0.85 });
const darkWood = new THREE.MeshStandardMaterial({ color: 0x302016, roughness: 0.9 });
const wallMat = new THREE.MeshStandardMaterial({ color: 0x88745f, roughness: 1 });
const gold = new THREE.MeshStandardMaterial({ color: 0xc49a50, metalness: 0.5 });
const fabric = new THREE.MeshStandardMaterial({ color: 0x693c45 });
const black = new THREE.MeshStandardMaterial({ color: 0x17120e });
const rugMat = new THREE.MeshStandardMaterial({ color: 0x71343b });

const bookMaterials = [
    0x8c3434, 0x345b45, 0x9a7434,
    0x353d70, 0x69442b, 0x70466a
].map(c => new THREE.MeshStandardMaterial({ color: c }));

// LIGHTING
scene.add(new THREE.AmbientLight(0xffffff, 2.2));

const mainLight = new THREE.DirectionalLight(0xffe0b0, 2);
mainLight.position.set(4, 10, 5);
scene.add(mainLight);

function pointLight(x, y, z, intensity = 35, distance = 12) {
    const light = new THREE.PointLight(0xffc77c, intensity, distance);
    light.position.set(x, y, z);
    scene.add(light);
}

pointLight(0, 4, 0, 60, 25);
pointLight(-6, 3.5, 2, 35, 15);
pointLight(6, 3.5, 2, 35, 15);
pointLight(0, 4, -12, 45, 15);
pointLight(0, 4, -18, 45, 15);
pointLight(0, 4, -28, 60, 20);
pointLight(-6, 3.5, -32, 35, 15);
pointLight(6, 3.5, -32, 35, 15);
pointLight(0, 4, -38, 45, 12);

// HELPERS
function box(name, x, y, z, w, h, d, material, parent = scene) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d), material
    );
    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function cylinder(x, y, z, rt, rb, height, material, parent = scene) {
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(rt, rb, height, 16), material
    );
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
}

function sphere(x, y, z, radius, material, parent = scene) {
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 16, 12), material
    );
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
}

function floor(name, x, z, w, d, color = 0x493021) {
    const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshStandardMaterial({ color, roughness: 1 })
    );
    mesh.name = name;
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, z);
    scene.add(mesh);
    return mesh;
}

// =====================================================
// ENTRANCE HALL
// =====================================================

floor('Entrance floor', 0, 0, 20, 16);

for (let z = -7.5; z <= 7.5; z += 0.65) {
    box('Floorboard', 0, 0.02, z, 19.8, 0.04, 0.6, wood);
}

box('Left wall', -10, 2.5, 0, 0.4, 5, 16, wallMat);
box('Right wall', 10, 2.5, 0, 0.4, 5, 16, wallMat);
box('Front wall', 0, 2.5, 8, 20, 5, 0.4, wallMat);

box('Back left wall', -6, 2.5, -8, 8, 5, 0.4, wallMat);
box('Back right wall', 6, 2.5, -8, 8, 5, 0.4, wallMat);
box('Door header', 0, 4.5, -8, 4.2, 1, 0.4, wallMat);

box('Entrance ceiling', 0, 5.1, 0, 20, 0.25, 16, darkWood);

for (let z = -6; z <= 6; z += 3) {
    box('Left decorative panel', -9.75, 2, z, 0.08, 2.2, 1.8, darkWood);
    box('Right decorative panel', 9.75, 2, z, 0.08, 2.2, 1.8, darkWood);
}

// Rug
const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 4), rugMat
);
rug.rotation.x = -Math.PI / 2;
rug.position.set(0, 0.06, 1);
scene.add(rug);

box('Rug border', 0, 0.07, -1, 6, 0.03, 0.1, gold);
box('Rug border', 0, 0.07, 3, 6, 0.03, 0.1, gold);

// Entrance table
box('Table top', 0, 1.2, 0.5, 3, 0.2, 1.6, wood);

for (const x of [-1.25, 1.25]) {
    for (const z of [-0.1, 1.1]) {
        box('Table leg', x, 0.6, z, 0.18, 1.2, 0.18, darkWood);
    }
}

cylinder(0, 1.5, 0.5, 0.2, 0.3, 0.4, gold);

// Sofa
box('Sofa seat', 7.7, 0.65, 1.5, 1.8, 0.45, 3, fabric);
box('Sofa back', 8.5, 1.35, 1.5, 0.3, 1.3, 3, fabric);
box('Sofa arm left', 7.7, 1, 0.1, 1.8, 0.7, 0.3, darkWood);
box('Sofa arm right', 7.7, 1, 2.9, 1.8, 0.7, 0.3, darkWood);

// Entrance bookshelf
box('Bookshelf back', -8.9, 2, -2, 0.25, 3.8, 3, darkWood);

for (let y = 0.4; y <= 3.4; y += 0.9) {
    box('Bookshelf shelf', -8.55, y, -2, 0.55, 0.12, 3, wood);
}

for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 7; i++) {
        box(
            'Book', -8.48, 0.75 + row * 0.9, -3.1 + i * 0.4,
            0.25, 0.65, 0.3,
            bookMaterials[(i + row) % bookMaterials.length]
        );
    }
}

// =====================================================
// ENTRANCE DOUBLE DOORS
// =====================================================

const leftDoor = new THREE.Group();
leftDoor.position.set(-2, 0, -7.7);
scene.add(leftDoor);

box('Left door panel', 1, 1.9, 0, 2, 3.8, 0.2, wood, leftDoor);
box('Left door decoration', 1, 2, 0.13, 1.4, 2.6, 0.05, darkWood, leftDoor);
box('Left door gold panel', 1, 2, 0.17, 1.15, 2.3, 0.04, gold, leftDoor);

const rightDoor = new THREE.Group();
rightDoor.position.set(2, 0, -7.7);
scene.add(rightDoor);

box('Right door panel', -1, 1.9, 0, 2, 3.8, 0.2, wood, rightDoor);
box('Right door decoration', -1, 2, 0.13, 1.4, 2.6, 0.05, darkWood, rightDoor);
box('Right door gold panel', -1, 2, 0.17, 1.15, 2.3, 0.04, gold, rightDoor);

sphere(-0.25, 1.9, -7.45, 0.09, gold);
sphere(0.25, 1.9, -7.45, 0.09, gold);

box('Door left frame', -2.15, 2, -7.65, 0.2, 4.1, 0.4, darkWood);
box('Door right frame', 2.15, 2, -7.65, 0.2, 4.1, 0.4, darkWood);
box('Door top frame', 0, 4, -7.65, 4.4, 0.2, 0.4, darkWood);

// =====================================================
// CORRIDOR
// =====================================================

floor('Corridor floor', 0, -15.75, 4.4, 16);

for (let z = -8.5; z >= -23; z -= 0.7) {
    box('Corridor floorboard', 0, 0.02, z, 4.2, 0.04, 0.65, wood);
}

box('Corridor left wall', -2.2, 2.5, -15.75, 0.4, 5, 16, wallMat);
box('Corridor right wall', 2.2, 2.5, -15.75, 0.4, 5, 16, wallMat);
box('Corridor ceiling', 0, 5.1, -15.75, 4.4, 0.25, 16, darkWood);

for (const z of [-10, -13, -16, -19, -22]) {
    box('Left corridor panel', -1.97, 2, z, 0.06, 2, 1.5, darkWood);
    box('Right corridor panel', 1.97, 2, z, 0.06, 2, 1.5, darkWood);
}

for (const z of [-11, -16, -21]) {
    pointLight(0, 3.5, z, 30, 8);
    sphere(0, 4.2, z, 0.13,
        new THREE.MeshBasicMaterial({ color: 0xffd18c }));
}

// =====================================================
// ANCIENT LIBRARY
// =====================================================

floor('Library floor', 0, -31.5, 18, 17);

for (let z = -24; z >= -39; z -= 0.8) {
    box('Library floorboard', 0, 0.02, z, 17.8, 0.04, 0.7, wood);
}

box('Library left wall', -9, 2.5, -31.5, 0.4, 5, 17, wallMat);
box('Library right wall', 9, 2.5, -31.5, 0.4, 5, 17, wallMat);

// Back wall has an opening for the escape door
box('Library back left wall', -5.25, 2.5, -40, 7.5, 5, 0.4, wallMat);
box('Library back right wall', 5.25, 2.5, -40, 7.5, 5, 0.4, wallMat);
box('Library back header', 0, 4.5, -40, 3, 1, 0.4, wallMat);

box('Library ceiling', 0, 5.1, -31.5, 18, 0.25, 17, darkWood);

// Bookshelves
function createBookshelf(x, z, rotationY = 0) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotationY;
    scene.add(group);

    box('Bookshelf back', 0, 2, 0, 0.3, 4, 4, darkWood, group);

    for (let y = 0.35; y <= 3.5; y += 0.85) {
        box('Bookshelf shelf', 0.22, y, 0, 0.7, 0.12, 4, wood, group);
    }

    for (let row = 0; row < 4; row++) {
        for (let i = 0; i < 9; i++) {
            box(
                'Library book',
                0.25, 0.65 + row * 0.85, -1.65 + i * 0.4,
                0.3, 0.58, 0.25,
                bookMaterials[(i + row) % bookMaterials.length],
                group
            );
        }
    }
}

createBookshelf(-7.8, -31, Math.PI / 2);
createBookshelf(7.8, -31, -Math.PI / 2);
createBookshelf(-4.5, -38, 0);
createBookshelf(4.5, -38, 0);

// Library table
box('Library table top', 0, 1.2, -31, 3.5, 0.2, 2, wood);

for (const x of [-1.5, 1.5]) {
    for (const z of [-31.8, -30.2]) {
        box('Library table leg', x, 0.6, z, 0.16, 1.2, 0.16, darkWood);
    }
}

// Books on table
for (let i = 0; i < 3; i++) {
    box(
        'Book on table',
        -0.7 + i * 0.7, 1.4 + i * 0.1, -31,
        0.8, 0.12, 0.55, bookMaterials[i]
    );
}

// Chairs
for (const x of [-3, 3]) {
    box('Chair seat', x, 0.7, -31, 1.2, 0.2, 1.2, fabric);
    box('Chair back', x, 1.3, -31.5, 1.2, 1.2, 0.2, darkWood);

    for (const dx of [-0.45, 0.45]) {
        for (const dz of [-0.4, 0.4]) {
            box('Chair leg', x + dx, 0.35, -31 + dz, 0.12, 0.7, 0.12, darkWood);
        }
    }
}

// Library painting moved to the left wall
box('Painting frame', -8.72, 3.2, -35, 0.15, 2.3, 2, gold);
box('Painting canvas', -8.62, 3.2, -35, 0.05, 2, 1.7, black);

// =====================================================
// GOLDEN ESCAPE KEY
// =====================================================

let keyCollected = false;

const escapeKey = new THREE.Group();

const keyRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.045, 8, 20), gold
);
escapeKey.add(keyRing);

const keyStem = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.07, 0.07), gold
);
keyStem.position.set(0.32, 0, 0);
escapeKey.add(keyStem);

const keyTooth = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.18, 0.07), gold
);
keyTooth.position.set(0.52, -0.08, 0);
escapeKey.add(keyTooth);

escapeKey.position.set(0.8, 1.58, -31);
scene.add(escapeKey);

// =====================================================
// LOCKED EXIT DOOR
// =====================================================

let exitOpen = false;
let gameCompleted = false;

const exitDoor = new THREE.Group();
exitDoor.position.set(-1.5, 0, -39.7);
scene.add(exitDoor);

box('Exit door panel', 1.5, 1.9, 0, 3, 3.8, 0.2, darkWood, exitDoor);
box('Exit door inner panel', 1.5, 2, 0.13, 2.3, 2.8, 0.05, wood, exitDoor);
box('Exit door gold detail', 1.5, 2, 0.17, 0.12, 2.5, 0.04, gold, exitDoor);
sphere(2.65, 1.9, 0.2, 0.1, gold, exitDoor);

box('Exit left frame', -1.65, 2, -39.7, 0.25, 4.1, 0.4, darkWood);
box('Exit right frame', 1.65, 2, -39.7, 0.25, 4.1, 0.4, darkWood);
box('Exit top frame', 0, 4, -39.7, 3.5, 0.2, 0.4, darkWood);

// Exit sign
box('Exit sign board', 0, 4.35, -39.65, 1.5, 0.35, 0.12, darkWood);

const exitSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.18, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x42d66b })
);
exitSign.position.set(0, 4.35, -39.55);
scene.add(exitSign);

// =====================================================
// PLAYER CONTROLS
// =====================================================

const keys = {};

let started = false;
let doorOpen = false;

let yaw = 0;
let pitch = 0;

let mouseForward = false;
let mouseBackward = false;

const startScreen = document.getElementById('start-screen');
const startButton = document.getElementById('start-button');
const hud = document.getElementById('hud');
const message = document.getElementById('message');

startButton.addEventListener('click', () => {
    document.body.requestPointerLock();
});

document.addEventListener('pointerlockchange', () => {
    started = document.pointerLockElement === document.body;

    if (!gameCompleted) {
        startScreen.style.display = started ? 'none' : 'flex';
    }

    hud.style.display = started ? 'block' : 'none';

    if (!started) {
        mouseForward = false;
        mouseBackward = false;
    }
});

// Mouse look
document.addEventListener('mousemove', event => {
    if (!started) return;

    yaw -= event.movementX * 0.002;
    pitch -= event.movementY * 0.002;
    pitch = THREE.MathUtils.clamp(pitch, -1.2, 1.2);
});

// Mouse movement
window.addEventListener('mousedown', event => {
    if (!started) return;

    if (event.button === 0) mouseForward = true;
    if (event.button === 2) mouseBackward = true;
});

window.addEventListener('mouseup', event => {
    if (event.button === 0) mouseForward = false;
    if (event.button === 2) mouseBackward = false;
});

window.addEventListener('contextmenu', event => {
    event.preventDefault();
});

// =====================================================
// INTERACTIONS - PRESS E
// =====================================================

window.addEventListener('keydown', event => {
    const keyPressed = event.key.toLowerCase();
    keys[keyPressed] = true;

    if (keyPressed !== 'e' || !started || gameCompleted) return;

    // Collect golden key
    if (!keyCollected) {
        const distanceToKey = camera.position.distanceTo(
            escapeKey.position
        );

        if (distanceToKey < 3) {
            keyCollected = true;
            scene.remove(escapeKey);

            if (message) {
                message.textContent = 'Golden key collected! Find the exit door.';
            }
            return;
        }
    }

    // Unlock exit door
    const distanceToExit = camera.position.distanceTo(
        new THREE.Vector3(0, 1.7, -39)
    );

    if (distanceToExit < 3.5) {
        if (keyCollected) {
            exitOpen = true;

            if (message) {
                message.textContent = 'The exit is unlocked! Walk through the door!';
            }
        } else {
            if (message) {
                message.textContent = 'The exit is locked. Find the golden key first!';
            }
        }
        return;
    }

    // Entrance double doors
    const distanceToDoors = camera.position.distanceTo(
        new THREE.Vector3(0, 1.7, -7)
    );

    if (distanceToDoors < 4.5) {
        doorOpen = !doorOpen;

        if (message) {
            message.textContent = doorOpen
                ? 'The doors are opening...'
                : 'The doors are closing...';
        }
    }
});

window.addEventListener('keyup', event => {
    keys[event.key.toLowerCase()] = false;
});

window.addEventListener('blur', () => {
    mouseForward = false;
    mouseBackward = false;

    for (const key in keys) keys[key] = false;
});

// =====================================================
// MOVEMENT
// =====================================================

function updateMovement(delta) {
    if (!started || gameCompleted) return;

    const turnSpeed = 2.4;
    const speed = keys['shift'] ? 7 : 4;

    if (keys['a'] || keys['arrowleft']) {
        yaw += turnSpeed * delta;
    }

    if (keys['d'] || keys['arrowright']) {
        yaw -= turnSpeed * delta;
    }

    const forward = new THREE.Vector3(
        -Math.sin(yaw), 0, -Math.cos(yaw)
    );

    let move = 0;

    if (keys['w'] || keys['arrowup'] || mouseForward) move += 1;
    if (keys['s'] || keys['arrowdown'] || mouseBackward) move -= 1;

    const next = camera.position.clone();
    next.addScaledVector(forward, move * speed * delta);

    // Entrance hall - stop at the doorway boundary only
if (next.z > -7.7) {
    next.x = THREE.MathUtils.clamp(next.x, -9, 9);
    next.z = Math.min(next.z, 7.3);
}

    // Automatically open entrance doors
    if (
        camera.position.z < -5.5 &&
        camera.position.z > -8.5 &&
        Math.abs(camera.position.x) < 1.8
    ) {
        doorOpen = true;
    }

    // Doorway and corridor - allow passage through open doors
if (next.z <= -7.7 && next.z > -24) {
    next.x = THREE.MathUtils.clamp(next.x, -1.5, 1.5);
}

// Keep corridor movement clear
if (next.z <= -24 && next.z > -38.5) {
    next.x = THREE.MathUtils.clamp(next.x, -8, 8);
}
    // Library area
    if (next.z <= -24 && next.z >= -38.5) {
        next.x = THREE.MathUtils.clamp(next.x, -8, 8);
    }

    // Exit passage: only available after unlocking
    if (next.z < -38.5) {
        if (exitOpen) {
            next.x = THREE.MathUtils.clamp(next.x, -1.2, 1.2);
            next.z = Math.max(next.z, -46);
        } else {
            next.z = -38.5;
            next.x = THREE.MathUtils.clamp(next.x, -8, 8);
        }
    }

    camera.position.copy(next);
    camera.position.y = 1.7;

    // Escape completion
    if (exitOpen && camera.position.z < -41) {
        gameCompleted = true;
        mouseForward = false;
        mouseBackward = false;

        if (message) {
            message.textContent = 'YOU ESCAPED! MysteryRealm completed!';
        }

        if (document.pointerLockElement) {
            document.exitPointerLock();
        }

        startScreen.style.display = 'flex';
        startScreen.innerHTML = `
            <div>
                <h1>YOU ESCAPED!</h1>
                <p>You found the golden key and escaped the ancient library.</p>
                <p>MYSTERYREALM - GAME COMPLETED</p>
            </div>
        `;
    }
}

// =====================================================
// DOOR ANIMATION
// =====================================================

function updateDoors() {
    const entranceTarget = doorOpen ? Math.PI / 2 : 0;

    leftDoor.rotation.y = THREE.MathUtils.lerp(
        leftDoor.rotation.y, -entranceTarget, 0.09
    );

    rightDoor.rotation.y = THREE.MathUtils.lerp(
        rightDoor.rotation.y, entranceTarget, 0.09
    );

    const exitTarget = exitOpen ? Math.PI / 2 : 0;

    exitDoor.rotation.y = THREE.MathUtils.lerp(
        exitDoor.rotation.y, exitTarget, 0.09
    );
}

// =====================================================
// ROOM INFORMATION AND OBJECTIVES
// =====================================================

function updateRoom() {
    const roomName = document.getElementById('room-name');
    const objective = document.getElementById('objective');

    if (!roomName || !objective) return;

    if (camera.position.z > -7.7) {
        roomName.textContent = 'Entrance Hall';
        objective.textContent = 'Objective: Find the double doors';
    } else if (camera.position.z > -23.5) {
        roomName.textContent = 'Mysterious Corridor';
        objective.textContent = 'Objective: Explore the corridor';
    } else if (camera.position.z > -38.5) {
        roomName.textContent = 'Ancient Library';

        objective.textContent = keyCollected
            ? 'Objective: Find and unlock the exit door'
            : 'Objective: Find the golden key on the table';
    } else {
        roomName.textContent = 'Exit Passage';
        objective.textContent = 'Objective: Escape the mansion!';
    }
}

// =====================================================
// GAME LOOP
// =====================================================

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    if (started) {
        camera.rotation.y = yaw;
        camera.rotation.x = pitch;

        updateMovement(delta);
        updateRoom();
    }

    updateDoors();
    renderer.render(scene, camera);
}

// WINDOW RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
