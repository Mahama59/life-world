import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import {
    playerData,
    addMoney,
    spendMoney,
    increaseSkill,
    addLifeEvent
} from "./game/player.js";

const container = document.getElementById("game-container");

// ------------------------------------
// SCENE
// ------------------------------------

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);

// ------------------------------------
// CAMERA
// ------------------------------------

const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 6, 10);

// ------------------------------------
// RENDERER
// ------------------------------------

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

container.appendChild(renderer.domElement);

// ------------------------------------
// LIGHT
// ------------------------------------

const sunlight = new THREE.DirectionalLight(
    0xffffff,
    2
);

sunlight.position.set(10, 20, 10);

scene.add(sunlight);

const ambient = new THREE.AmbientLight(
    0xffffff,
    0.6
);

scene.add(ambient);

// ------------------------------------
// GROUND
// ------------------------------------

const groundGeometry =
    new THREE.PlaneGeometry(200, 200);

const groundMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x4caf50
    });

const ground =
    new THREE.Mesh(
        groundGeometry,
        groundMaterial
    );

ground.rotation.x = -Math.PI / 2;

scene.add(ground);

// ------------------------------------
// ROAD
// ------------------------------------

function createRoad(x, z, width, depth) {

    const geometry =
        new THREE.BoxGeometry(
            width,
            0.1,
            depth
        );

    const material =
        new THREE.MeshStandardMaterial({
            color: 0x333333
        });

    const road =
        new THREE.Mesh(
            geometry,
            material
        );

    road.position.set(x, 0.05, z);

    scene.add(road);
}

createRoad(0, 0, 200, 12);
createRoad(0, 0, 12, 200);

// ------------------------------------
// BUILDING
// ------------------------------------

function createBuilding(
    x,
    z,
    width,
    height,
    depth
) {

    const geometry =
        new THREE.BoxGeometry(
            width,
            height,
            depth
        );

    const material =
        new THREE.MeshStandardMaterial({
            color: 0xd6d6d6
        });

    const building =
        new THREE.Mesh(
            geometry,
            material
        );

    building.position.set(
        x,
        height / 2,
        z
    );

    scene.add(building);
}

// Houses
createBuilding(-25, -20, 12, 8, 10);
createBuilding(25, -20, 12, 8, 10);

// School
createBuilding(
    -30,
    25,
    25,
    12,
    18
);

// Shop
createBuilding(
    30,
    25,
    15,
    7,
    12
);

// ------------------------------------
// PLAYER
// ------------------------------------

const playerGeometry =
    new THREE.BoxGeometry(
        1,
        2,
        1
    );

const playerMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x0066ff
    });

const player =
    new THREE.Mesh(
        playerGeometry,
        playerMaterial
    );

player.position.set(
    0,
    1,
    8
);

scene.add(player);

// ------------------------------------
// MOVEMENT
// ------------------------------------

const keys = {
    up: false,
    down: false,
    left: false,
    right: false
};

function setKey(key, value) {
    keys[key] = value;
}

document
    .getElementById("up")
    .addEventListener("pointerdown",
        () => setKey("up", true));

document
    .getElementById("up")
    .addEventListener("pointerup",
        () => setKey("up", false));

document
    .getElementById("down")
    .addEventListener("pointerdown",
        () => setKey("down", true));

document
    .getElementById("down")
    .addEventListener("pointerup",
        () => setKey("down", false));

document
    .getElementById("left")
    .addEventListener("pointerdown",
        () => setKey("left", true));

document
    .getElementById("left")
    .addEventListener("pointerup",
        () => setKey("left", false));

document
    .getElementById("right")
    .addEventListener("pointerdown",
        () => setKey("right", true));

document
    .getElementById("right")
    .addEventListener("pointerup",
        () => setKey("right", false));

// ------------------------------------
// KEYBOARD
// ------------------------------------

window.addEventListener(
    "keydown",
    event => {

        if (event.key === "w")
            keys.up = true;

        if (event.key === "s")
            keys.down = true;

        if (event.key === "a")
            keys.left = true;

        if (event.key === "d")
            keys.right = true;
    }
);

window.addEventListener(
    "keyup",
    event => {

        if (event.key === "w")
            keys.up = false;

        if (event.key === "s")
            keys.down = false;

        if (event.key === "a")
            keys.left = false;

        if (event.key === "d")
            keys.right = false;
    }
);

// ------------------------------------
// GAME LOOP
// ------------------------------------

function animate() {

    requestAnimationFrame(animate);

    const speed = 0.15;

    if (keys.up)
        player.position.z -= speed;

    if (keys.down)
        player.position.z += speed;

    if (keys.left)
        player.position.x -= speed;

    if (keys.right)
        player.position.x += speed;

    // Camera follows player

    camera.position.x =
        player.position.x;

    camera.position.z =
        player.position.z + 10;

    camera.lookAt(
        player.position.x,
        player.position.y,
        player.position.z
    );

    renderer.render(
        scene,
        camera
    );
}

function updateHUD() {

    const info = document.getElementById("player-info");

    info.innerHTML = `
        👤 ${playerData.name}
        <br>
        🎂 Age: ${playerData.age}
        <br>
        💰 Money: GH₵${playerData.money}
        <br>
        ❤️ Health: ${playerData.health}
        <br>
        ⚡ Energy: ${playerData.energy}
        <br>
        🍔 Hunger: ${playerData.hunger}
    `;
}

updateHUD();

animate();

// ------------------------------------
// RESIZE
// ------------------------------------

window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    }
);