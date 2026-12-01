# Character and renderer sources

The character geometry, skin weights and 65-bone rig are Quaternius **Universal Base Characters — Standard / Superhero Male**, dedicated under CC0 1.0 Universal.

- Original author: https://quaternius.com/packs/universalbasecharacters.html
- Official download: https://quaternius.itch.io/universal-base-characters
- CC0: https://creativecommons.org/publicdomain/zero/1.0/
- Source pack file: `Base Characters/Godot - UE/Superhero_Male_FullBody.gltf`
- The GLB was retrieved from the public CC0 packaging at https://github.com/programasweights/avatar/blob/main/public/assets/character.glb (Git blob `b3fd79533fdb9fcedd077744f7e120920eb6cc97`, 741320 bytes). The source GLB is unchanged. At runtime, character-style.mjs gently narrows limb surfaces, averages surface normals and applies sportswear/skin colours. Bone lengths and skin weights are retained.
- No Mixamo model or animation is included. The exercise movement curves, IK and props in this app are authored in code. They are illustrative motion, not motion capture or certified coaching.

Three.js r180, GLTFLoader, OrbitControls and BufferGeometryUtils are MIT licensed. The full license is retained in `vendor/THREE-LICENSE.txt`. Source: https://github.com/mrdoob/three.js/tree/r180

Video footage is not downloaded or republished. The app embeds the original YouTube player on user request and displays the creator, direct source link, relevant chapter and equipment differences. Video rights remain with the original creators. The catalogue is in `lesson-sources.js`.
