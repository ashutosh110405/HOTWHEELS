/* ==========================================================================
   Hot Wheels Marketplace — Pure-JS Real-Time 3D Diecast Car Renderer
   Watertight lofted 3D car bodies, verified outward face normals,
   two-sided 16-segment 3D wheels + axles, body-specific aero & details.
   Zero external CDN dependencies.
   ========================================================================== */

(function () {
    'use strict';

    function hexToRgb(hex) {
        const clean = (hex || '#00529B').replace('#', '');
        const full = clean.length === 3
            ? clean.split('').map(c => c + c).join('')
            : clean.padEnd(6, '0').slice(0, 6);
        const num = parseInt(full, 16);
        return {
            r: (num >> 16) & 255,
            g: (num >> 8) & 255,
            b: num & 255
        };
    }

    function shadeColor(rgb, factor, spec = 0) {
        const r = Math.min(255, Math.max(0, Math.round(rgb.r * factor + spec * 255)));
        const g = Math.min(255, Math.max(0, Math.round(rgb.g * factor + spec * 255)));
        const b = Math.min(255, Math.max(0, Math.round(rgb.b * factor + spec * 255)));
        return `rgb(${r},${g},${b})`;
    }

    function rotatePoint(p, rx, ry, rz) {
        const [x, y, z] = p;
        // Rotate Y (yaw)
        const cy = Math.cos(ry), sy = Math.sin(ry);
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        // Rotate X (pitch)
        const cx = Math.cos(rx), sx = Math.sin(rx);
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        // Rotate Z (roll / bank)
        const cz = Math.cos(rz), sz = Math.sin(rz);
        const x3 = x1 * cz - y2 * sz;
        const y3 = x1 * sz + y2 * cz;
        return [x3, y3, z2];
    }

    function sub(a, b) {
        return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    }

    function cross(a, b) {
        return [
            a[1] * b[2] - a[2] * b[1],
            a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0]
        ];
    }

    function normalize(v) {
        const len = Math.hypot(v[0], v[1], v[2]) || 1;
        return [v[0] / len, v[1] / len, v[2] / len];
    }

    function dot(a, b) {
        return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    }

    // Guarantees outward-facing winding order in our (+x right, +y up, +z toward camera) space
    function addOrientedFace(faces, pts, outwardHint, colorType, extra = {}) {
        const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]));
        const ordered = dot(n, outwardHint) < 0 ? [...pts].reverse() : pts;
        faces.push({ pts: ordered, colorType, ...extra });
    }

    function addBox(faces, cx, cy, cz, sx, sy, sz, colorType, extra = {}) {
        const hx = sx / 2, hy = sy / 2, hz = sz / 2;
        const v = [
            [cx - hx, cy - hy, cz - hz], // 0: L B Back
            [cx + hx, cy - hy, cz - hz], // 1: R B Back
            [cx + hx, cy + hy, cz - hz], // 2: R T Back
            [cx - hx, cy + hy, cz - hz], // 3: L T Back
            [cx - hx, cy - hy, cz + hz], // 4: L B Front
            [cx + hx, cy - hy, cz + hz], // 5: R B Front
            [cx + hx, cy + hy, cz + hz], // 6: R T Front
            [cx - hx, cy + hy, cz + hz]  // 7: L T Front
        ];
        addOrientedFace(faces, [v[0], v[3], v[2], v[1]], [0, 0, -1], colorType, extra); // back
        addOrientedFace(faces, [v[4], v[5], v[6], v[7]], [0, 0, 1], colorType, extra);  // front
        addOrientedFace(faces, [v[0], v[4], v[7], v[3]], [-1, 0, 0], colorType, extra); // left
        addOrientedFace(faces, [v[1], v[2], v[6], v[5]], [1, 0, 0], colorType, extra);  // right
        addOrientedFace(faces, [v[3], v[7], v[6], v[2]], [0, 1, 0], colorType, extra);  // top
        addOrientedFace(faces, [v[0], v[1], v[5], v[4]], [0, -1, 0], colorType, extra); // bottom
    }

    // Closed watertight lofted hull along Z-stations: each station = { z, yBot, yTop, wBot, wTop }
    function addLoftedHull(faces, stations, colorType, topColorType) {
        const topType = topColorType || colorType;
        for (let i = 0; i < stations.length - 1; i++) {
            const a = stations[i];
            const b = stations[i + 1];

            const aLB = [-a.wBot, a.yBot, a.z], aRB = [a.wBot, a.yBot, a.z];
            const aLT = [-a.wTop, a.yTop, a.z], aRT = [a.wTop, a.yTop, a.z];
            const bLB = [-b.wBot, b.yBot, b.z], bRB = [b.wBot, b.yBot, b.z];
            const bLT = [-b.wTop, b.yTop, b.z], bRT = [b.wTop, b.yTop, b.z];

            // Left side (-x), Right side (+x), Top (+y), Bottom (-y)
            addOrientedFace(faces, [aLB, bLB, bLT, aLT], [-1, 0.15, 0], colorType);
            addOrientedFace(faces, [aRB, aRT, bRT, bRB], [1, 0.15, 0], colorType);
            addOrientedFace(faces, [aLT, bLT, bRT, aRT], [0, 1, 0], topType);
            addOrientedFace(faces, [aLB, aRB, bRB, bLB], [0, -1, 0], 'chassis');
        }

        // Rear cap (-z)
        const f = stations[0];
        addOrientedFace(faces, [
            [-f.wBot, f.yBot, f.z],
            [-f.wTop, f.yTop, f.z],
            [f.wTop, f.yTop, f.z],
            [f.wBot, f.yBot, f.z]
        ], [0, 0, -1], colorType);

        // Front cap (+z)
        const l = stations[stations.length - 1];
        addOrientedFace(faces, [
            [-l.wBot, l.yBot, l.z],
            [l.wBot, l.yBot, l.z],
            [l.wTop, l.yTop, l.z],
            [-l.wTop, l.yTop, l.z]
        ], [0, 0, 1], colorType);
    }

    // Complete 2-sided 16-segment 3D wheel with tread, outer rim, inner rim, and optional redline ring
    function addWheel(faces, x, y, z, radius, width, side, isRedline) {
        const segs = 16;
        const innerR = radius * 0.54;
        const rimRingR = radius * 0.72;
        const xIn = side > 0 ? x - width / 2 : x + width / 2;
        const xOut = side > 0 ? x + width / 2 : x - width / 2;
        const outHint = [side, 0, 0];
        const inHint = [-side, 0, 0];

        for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 1) / segs) * Math.PI * 2;
            const am = (a0 + a1) * 0.5;
            const y0 = y + Math.sin(a0) * radius;
            const z0 = z + Math.cos(a0) * radius;
            const y1 = y + Math.sin(a1) * radius;
            const z1 = z + Math.cos(a1) * radius;

            const iy0 = y + Math.sin(a0) * innerR;
            const iz0 = z + Math.cos(a0) * innerR;
            const iy1 = y + Math.sin(a1) * innerR;
            const iz1 = z + Math.cos(a1) * innerR;

            const ry0 = y + Math.sin(a0) * rimRingR;
            const rz0 = z + Math.cos(a0) * rimRingR;
            const ry1 = y + Math.sin(a1) * rimRingR;
            const rz1 = z + Math.cos(a1) * rimRingR;

            // Tire tread (outward radial normal)
            addOrientedFace(
                faces,
                [[xIn, y0, z0], [xOut, y0, z0], [xOut, y1, z1], [xIn, y1, z1]],
                [0, Math.sin(am), Math.cos(am)],
                'tire'
            );

            // Outer 5-spoke / alternating alloy hub
            const spokeColor = (i % 3 === 0) ? 'accent' : 'rim';
            addOrientedFace(
                faces,
                [[xOut, y, z], [xOut, iy0, iz0], [xOut, iy1, iz1]],
                outHint,
                spokeColor
            );

            // Optional Redline stripe ring on tire sidewall
            if (isRedline) {
                addOrientedFace(
                    faces,
                    [[xOut, iy0, iz0], [xOut, ry0, rz0], [xOut, ry1, rz1], [xOut, iy1, iz1]],
                    outHint,
                    'taillight'
                );
                addOrientedFace(
                    faces,
                    [[xOut, ry0, rz0], [xOut, y0, z0], [xOut, y1, z1], [xOut, ry1, rz1]],
                    outHint,
                    'tire'
                );
            } else {
                addOrientedFace(
                    faces,
                    [[xOut, iy0, iz0], [xOut, y0, z0], [xOut, y1, z1], [xOut, iy1, iz1]],
                    outHint,
                    'tire'
                );
            }

            // Inner wheel face (so wheels are solid from underneath and opposite angles)
            addOrientedFace(
                faces,
                [[xIn, y, z], [xIn, y0, z0], [xIn, y1, z1]],
                inHint,
                'tire'
            );
        }
    }

    function buildCarGeometry(bodyType) {
        const faces = [];
        const isExotic = bodyType === 'exotic';
        const isPickup = bodyType === 'pickup';
        const isJdm = bodyType === 'jdm';
        const isOriginal = bodyType === 'original';
        const isVintage = bodyType === 'vintage';

        // 1. Sculpted Lower Body Stations (from rear z=-1.72 to front z=+1.72)
        let bodyStations;
        if (isExotic) {
            bodyStations = [
                { z: -1.72, yBot: -0.08, yTop: 0.34, wBot: 0.72, wTop: 0.68 },
                { z: -1.25, yBot: -0.13, yTop: 0.38, wBot: 0.80, wTop: 0.76 },
                { z: -0.45, yBot: -0.14, yTop: 0.34, wBot: 0.78, wTop: 0.75 },
                { z: 0.48,  yBot: -0.14, yTop: 0.30, wBot: 0.76, wTop: 0.73 },
                { z: 1.15,  yBot: -0.12, yTop: 0.25, wBot: 0.78, wTop: 0.74 },
                { z: 1.62,  yBot: -0.10, yTop: 0.12, wBot: 0.71, wTop: 0.66 },
                { z: 1.74,  yBot: -0.08, yTop: 0.04, wBot: 0.64, wTop: 0.60 }
            ];
        } else if (isPickup) {
            bodyStations = [
                { z: -1.70, yBot: -0.10, yTop: 0.38, wBot: 0.73, wTop: 0.71 },
                { z: -0.25, yBot: -0.13, yTop: 0.38, wBot: 0.76, wTop: 0.74 },
                { z: 0.55,  yBot: -0.13, yTop: 0.38, wBot: 0.76, wTop: 0.73 },
                { z: 1.25,  yBot: -0.11, yTop: 0.35, wBot: 0.75, wTop: 0.71 },
                { z: 1.66,  yBot: -0.08, yTop: 0.26, wBot: 0.70, wTop: 0.66 }
            ];
        } else if (isOriginal) {
            bodyStations = [
                { z: -1.66, yBot: -0.08, yTop: 0.36, wBot: 0.70, wTop: 0.66 },
                { z: -1.00, yBot: -0.12, yTop: 0.40, wBot: 0.76, wTop: 0.72 },
                { z: 0.20,  yBot: -0.13, yTop: 0.36, wBot: 0.73, wTop: 0.69 },
                { z: 1.15,  yBot: -0.11, yTop: 0.33, wBot: 0.66, wTop: 0.62 },
                { z: 1.66,  yBot: -0.06, yTop: 0.24, wBot: 0.56, wTop: 0.52 }
            ];
        } else if (isVintage) {
            bodyStations = [
                { z: -1.68, yBot: -0.08, yTop: 0.30, wBot: 0.70, wTop: 0.66 },
                { z: -1.05, yBot: -0.12, yTop: 0.36, wBot: 0.77, wTop: 0.73 },
                { z: 0.00,  yBot: -0.13, yTop: 0.31, wBot: 0.72, wTop: 0.69 },
                { z: 1.00,  yBot: -0.12, yTop: 0.34, wBot: 0.76, wTop: 0.72 },
                { z: 1.68,  yBot: -0.06, yTop: 0.16, wBot: 0.65, wTop: 0.60 }
            ];
        } else {
            // Muscle & JDM sculpted profile
            bodyStations = [
                { z: -1.70, yBot: -0.09, yTop: 0.34, wBot: 0.73, wTop: 0.69 },
                { z: -1.10, yBot: -0.13, yTop: 0.37, wBot: 0.78, wTop: 0.74 },
                { z: 0.10,  yBot: -0.13, yTop: 0.34, wBot: 0.75, wTop: 0.72 },
                { z: 1.05,  yBot: -0.12, yTop: 0.32, wBot: 0.77, wTop: 0.73 },
                { z: 1.62,  yBot: -0.09, yTop: 0.22, wBot: 0.71, wTop: 0.66 },
                { z: 1.72,  yBot: -0.07, yTop: 0.14, wBot: 0.66, wTop: 0.62 }
            ];
        }
        addLoftedHull(faces, bodyStations, 'paint');

        // 2. Sculpted Cabin / Greenhouse (watertight loft sitting cleanly on the beltline)
        let cabinStations;
        if (isExotic) {
            cabinStations = [
                { z: -0.88, yBot: 0.32, yTop: 0.40, wBot: 0.63, wTop: 0.54 },
                { z: -0.35, yBot: 0.32, yTop: 0.67, wBot: 0.61, wTop: 0.49 },
                { z: 0.24,  yBot: 0.29, yTop: 0.66, wBot: 0.60, wTop: 0.48 },
                { z: 0.85,  yBot: 0.26, yTop: 0.32, wBot: 0.61, wTop: 0.53 }
            ];
            addLoftedHull(faces, cabinStations, 'glass', 'paint');
            // Exotic engine deck louver slats
            addBox(faces, 0, 0.37, -1.18, 0.76, 0.04, 0.46, 'chassis');
        } else if (isPickup) {
            cabinStations = [
                { z: -0.02, yBot: 0.36, yTop: 0.80, wBot: 0.64, wTop: 0.55 },
                { z: 0.45,  yBot: 0.36, yTop: 0.79, wBot: 0.63, wTop: 0.54 },
                { z: 0.86,  yBot: 0.34, yTop: 0.40, wBot: 0.63, wTop: 0.56 }
            ];
            addLoftedHull(faces, cabinStations, 'glass', 'paint');
            // Pickup cargo bed floor liner & tailgate trim
            addBox(faces, 0, 0.385, -0.88, 1.18, 0.03, 1.38, 'chassis');
            addBox(faces, 0, 0.40, -1.60, 1.28, 0.05, 0.14, 'accent');
        } else if (isOriginal) {
            cabinStations = [
                { z: -1.15, yBot: 0.35, yTop: 0.76, wBot: 0.60, wTop: 0.50 },
                { z: -0.25, yBot: 0.35, yTop: 0.76, wBot: 0.59, wTop: 0.49 },
                { z: 0.22,  yBot: 0.34, yTop: 0.39, wBot: 0.58, wTop: 0.52 }
            ];
            addLoftedHull(faces, cabinStations, 'glass', 'paint');
            // Exposed Chrome V8 Supercharger Blower + Dual Side Exhaust Headers
            addBox(faces, 0, 0.44, 0.92, 0.34, 0.22, 0.48, 'rim');
            addBox(faces, 0, 0.58, 0.96, 0.28, 0.08, 0.32, 'accent');
            addBox(faces, -0.76, 0.14, 0.15, 0.10, 0.09, 1.20, 'rim');
            addBox(faces, 0.76, 0.14, 0.15, 0.10, 0.09, 1.20, 'rim');
        } else {
            cabinStations = [
                { z: -1.10, yBot: 0.33, yTop: 0.39, wBot: 0.64, wTop: 0.56 },
                { z: -0.45, yBot: 0.33, yTop: 0.72, wBot: 0.62, wTop: 0.50 },
                { z: 0.22,  yBot: 0.32, yTop: 0.71, wBot: 0.61, wTop: 0.49 },
                { z: 0.75,  yBot: 0.30, yTop: 0.35, wBot: 0.62, wTop: 0.54 }
            ];
            addLoftedHull(faces, cabinStations, 'glass', 'paint');
            // Vintage Split-Window center rib
            if (isVintage) {
                addBox(faces, 0, 0.56, -0.77, 0.06, 0.05, 0.64, 'paint');
            }
        }

        // 3. Side Mirrors & Window Pillar Trim
        addBox(faces, -0.66, 0.41, 0.40, 0.14, 0.07, 0.10, 'paint');
        addBox(faces, 0.66, 0.41, 0.40, 0.14, 0.07, 0.10, 'paint');

        // 4. Racing Stripes (hood + trunk)
        if (!isPickup) {
            addBox(faces, 0, 0.30, 1.12, 0.26, 0.03, 0.78, 'accent');
            addBox(faces, 0, 0.36, -1.35, 0.26, 0.03, 0.52, 'accent');
        } else {
            addBox(faces, 0, 0.36, 1.18, 0.26, 0.03, 0.62, 'accent');
        }

        // 5. Body-specific Aero: GT Rear Wing / Ducktail / Muscle Hood Scoop
        if (isExotic || isJdm) {
            addBox(faces, -0.44, 0.47, -1.56, 0.07, 0.26, 0.16, 'chassis');
            addBox(faces, 0.44, 0.47, -1.56, 0.07, 0.26, 0.16, 'chassis');
            addBox(faces, 0, 0.61, -1.60, 1.44, 0.05, 0.32, 'accent');
        } else if (!isPickup && !isOriginal && !isVintage) {
            addBox(faces, 0, 0.36, 0.96, 0.34, 0.09, 0.44, 'chassis');
        }

        // 6. Front Splitter, Bumpers, Grille, Headlights, Taillights & Twin Exhausts
        addBox(faces, 0, -0.09, 1.70, 1.36, 0.07, 0.16, isVintage ? 'rim' : 'chassis');
        addBox(faces, 0, -0.07, -1.70, 1.38, 0.09, 0.12, isVintage ? 'rim' : 'chassis');
        addBox(faces, 0, 0.04, 1.71, 0.62, 0.10, 0.05, 'chassis');

        // Headlights
        addBox(faces, -0.46, 0.10, 1.70, 0.24, 0.09, 0.06, 'headlight');
        addBox(faces, 0.46, 0.10, 1.70, 0.24, 0.09, 0.06, 'headlight');

        // Taillights
        addBox(faces, -0.48, 0.16, -1.71, 0.28, 0.09, 0.05, 'taillight');
        addBox(faces, 0.48, 0.16, -1.71, 0.28, 0.09, 0.05, 'taillight');

        // Twin Chrome Exhausts
        addBox(faces, -0.34, -0.10, -1.75, 0.11, 0.09, 0.12, 'rim');
        addBox(faces, 0.34, -0.10, -1.75, 0.11, 0.09, 0.12, 'rim');

        // 7. Steel Axles & 4 Full Two-Sided 3D Wheels
        const frontR = isOriginal ? 0.31 : (isPickup ? 0.34 : 0.30);
        const rearR = isOriginal ? 0.38 : (isPickup ? 0.35 : 0.32);
        const wheelY = -0.17;
        const rearWheelY = wheelY + (rearR - frontR) * 0.45;

        addBox(faces, 0, wheelY, 1.04, 1.48, 0.06, 0.06, 'rim');
        addBox(faces, 0, rearWheelY, -1.04, 1.50, 0.06, 0.06, 'rim');

        addWheel(faces, -0.78, wheelY, 1.04, frontR, 0.23, -1, isVintage);
        addWheel(faces, 0.78, wheelY, 1.04, frontR, 0.23, 1, isVintage);
        addWheel(faces, -0.80, rearWheelY, -1.04, rearR, 0.27, -1, isVintage);
        addWheel(faces, 0.80, rearWheelY, -1.04, rearR, 0.27, 1, isVintage);

        return faces;
    }

    function createViewer(container, options = {}) {
        if (!container) return null;

        const state = {
            bodyType: options.bodyType || 'muscle',
            paintHex: options.paintHex || '#00529B',
            accentHex: options.accentHex || '#FF6600',
            yaw: options.yaw !== undefined ? options.yaw : 0.65,
            pitch: options.pitch !== undefined ? options.pitch : 0.24,
            roll: 0,
            autoSpin: options.autoSpin !== undefined ? options.autoSpin : true,
            wireframe: false,
            headlights: true,
            scrollDrive: options.scrollDrive || false,
            zoom: options.zoom || 1,
            dragging: false,
            lastX: 0,
            lastY: 0,
            rafId: null,
            destroyed: false
        };

        // Keep any hint overlay inside container while replacing canvas
        const existingHint = container.querySelector('.hw3d-hint');
        container.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.className = 'hw3d-canvas';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        canvas.style.cursor = 'grab';
        container.appendChild(canvas);
        if (existingHint) container.appendChild(existingHint);

        let faces = buildCarGeometry(state.bodyType);
        const lightDir = normalize([0.45, 0.82, 0.55]);

        function resizeCanvas() {
            const rect = container.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.max(220, Math.floor(rect.width));
            const h = Math.max(180, Math.floor(rect.height));
            if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
                canvas.width = w * dpr;
                canvas.height = h * dpr;
            }
        }

        function drawTrackPedestal(ctx, w, h, dpr, yaw, pitch) {
            const cx = w / 2;
            const cy = h * 0.66;
            const rx = Math.min(w, h) * 0.39 * state.zoom;
            const ry = rx * Math.max(0.20, Math.sin(Math.abs(pitch)) * 0.55 + 0.16);

            const grad = ctx.createRadialGradient(cx, cy, rx * 0.15, cx, cy, rx * 1.15);
            grad.addColorStop(0, 'rgba(0, 16, 36, 0.55)');
            grad.addColorStop(1, 'rgba(0, 16, 36, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(cx, cy + 6 * dpr, rx * 1.15, ry * 1.25, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.strokeStyle = 'rgba(255, 102, 0, 0.88)';
            ctx.lineWidth = 4 * dpr;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1.5 * dpr;
            ctx.setLineDash([8 * dpr, 8 * dpr]);
            ctx.lineDashOffset = -yaw * 45 * dpr;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx * 0.86, ry * 0.86, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        function render() {
            if (state.destroyed) return;
            resizeCanvas();

            const ctx = canvas.getContext('2d');
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            if (state.autoSpin && !state.dragging) {
                state.yaw += 0.008;
            }

            const scrollTilt = state.scrollDrive ? Math.sin(window.scrollY * 0.004) * 0.06 : 0;
            const effectiveYaw = state.yaw + (state.scrollDrive ? window.scrollY * 0.0032 : 0);
            const effectivePitch = state.pitch;
            const effectiveRoll = state.roll + scrollTilt;

            drawTrackPedestal(ctx, w, h, dpr, effectiveYaw, effectivePitch);

            const paintRgb = hexToRgb(state.paintHex);
            const accentRgb = hexToRgb(state.accentHex);
            const chassisRgb = { r: 28, g: 34, b: 44 };
            const glassRgb = { r: 22, g: 48, b: 78 };
            const tireRgb = { r: 24, g: 26, b: 30 };
            const rimRgb = { r: 215, g: 222, b: 232 };

            const camDist = 6.2;
            const scale = Math.min(w, h) * 0.94 * state.zoom;
            const centerX = w / 2;
            const centerY = h * 0.50;

            const projected = [];

            for (let i = 0; i < faces.length; i++) {
                const f = faces[i];
                const worldPts = f.pts.map(p => rotatePoint(p, effectivePitch, effectiveYaw, effectiveRoll));

                const e1 = sub(worldPts[1], worldPts[0]);
                const e2 = sub(worldPts[2], worldPts[0]);
                const n = normalize(cross(e1, e2));

                if (!state.wireframe && n[2] <= -0.02) continue;

                let avgZ = 0;
                const screenPts = worldPts.map(p => {
                    const zDepth = camDist - p[2];
                    avgZ += zDepth;
                    const factor = scale / Math.max(1.5, zDepth);
                    return [centerX + p[0] * factor, centerY - p[1] * factor];
                });
                avgZ /= worldPts.length;

                const diff = Math.max(0.24, dot(n, lightDir));
                const spec = Math.pow(Math.max(0, n[1] * 0.6 + n[2] * 0.7), 10) * 0.36;

                let fill;
                switch (f.colorType) {
                    case 'paint':
                        fill = shadeColor(paintRgb, 0.45 + diff * 0.65, spec);
                        break;
                    case 'accent':
                        fill = shadeColor(accentRgb, 0.5 + diff * 0.6, spec * 0.5);
                        break;
                    case 'glass':
                        fill = shadeColor(glassRgb, 0.55 + diff * 0.6, spec * 1.5);
                        break;
                    case 'tire':
                        fill = shadeColor(tireRgb, 0.55 + diff * 0.55, 0);
                        break;
                    case 'rim':
                        fill = shadeColor(rimRgb, 0.55 + diff * 0.55, spec * 0.9);
                        break;
                    case 'headlight':
                        fill = state.headlights ? '#FFF6B3' : '#9aa5b1';
                        break;
                    case 'taillight':
                        fill = state.headlights ? '#FF3B30' : '#8b1e1e';
                        break;
                    case 'chassis':
                    default:
                        fill = shadeColor(chassisRgb, 0.5 + diff * 0.5, 0);
                        break;
                }

                projected.push({ screenPts, avgZ, fill, colorType: f.colorType });
            }

            projected.sort((a, b) => b.avgZ - a.avgZ);

            for (let i = 0; i < projected.length; i++) {
                const face = projected[i];
                ctx.beginPath();
                ctx.moveTo(face.screenPts[0][0], face.screenPts[0][1]);
                for (let j = 1; j < face.screenPts.length; j++) {
                    ctx.lineTo(face.screenPts[j][0], face.screenPts[j][1]);
                }
                ctx.closePath();

                if (state.wireframe) {
                    ctx.fillStyle = 'rgba(0, 82, 155, 0.14)';
                    ctx.fill();
                    ctx.strokeStyle = face.colorType === 'accent' ? '#FF6600' : '#63b3ed';
                    ctx.lineWidth = 1.2 * dpr;
                    ctx.stroke();
                } else {
                    ctx.fillStyle = face.fill;
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
                    ctx.lineWidth = 0.75 * dpr;
                    ctx.stroke();
                }
            }

            if (state.headlights && !state.wireframe && Math.cos(effectiveYaw) > 0.15) {
                const glowAlpha = Math.min(0.28, Math.cos(effectiveYaw) * 0.28);
                const beamOriginX = centerX + Math.sin(effectiveYaw) * 90 * dpr;
                const beamOriginY = centerY + 18 * dpr;
                const beamGrad = ctx.createRadialGradient(beamOriginX, beamOriginY, 4 * dpr, beamOriginX, beamOriginY, 95 * dpr);
                beamGrad.addColorStop(0, `rgba(255, 246, 179, ${glowAlpha})`);
                beamGrad.addColorStop(1, 'rgba(255, 246, 179, 0)');
                ctx.fillStyle = beamGrad;
                ctx.beginPath();
                ctx.arc(beamOriginX, beamOriginY, 95 * dpr, 0, Math.PI * 2);
                ctx.fill();
            }

            state.rafId = requestAnimationFrame(render);
        }

        canvas.addEventListener('pointerdown', (e) => {
            state.dragging = true;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            canvas.style.cursor = 'grabbing';
            if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
        });

        canvas.addEventListener('pointermove', (e) => {
            if (!state.dragging) return;
            const dx = e.clientX - state.lastX;
            const dy = e.clientY - state.lastY;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            state.yaw += dx * 0.012;
            state.pitch = Math.max(-0.35, Math.min(0.85, state.pitch + dy * 0.008));
        });

        const stopDrag = () => {
            state.dragging = false;
            canvas.style.cursor = 'grab';
        };
        canvas.addEventListener('pointerup', stopDrag);
        canvas.addEventListener('pointercancel', stopDrag);

        state.rafId = requestAnimationFrame(render);

        return {
            setCar(car) {
                if (!car) return;
                state.bodyType = car.bodyType || 'muscle';
                state.paintHex = car.paintHex || '#00529B';
                state.accentHex = car.accentHex || '#FF6600';
                faces = buildCarGeometry(state.bodyType);
            },
            setAutoSpin(val) { state.autoSpin = Boolean(val); },
            setWireframe(val) { state.wireframe = Boolean(val); },
            setHeadlights(val) { state.headlights = Boolean(val); },
            setZoom(val) { state.zoom = Math.max(0.75, Math.min(1.4, val)); },
            resetView() {
                state.yaw = 0.65;
                state.pitch = 0.24;
                state.zoom = 1;
            },
            getState() { return { ...state }; },
            destroy() {
                state.destroyed = true;
                if (state.rafId) cancelAnimationFrame(state.rafId);
            },
            _debugFaces: () => faces
        };
    }

    window.HW3D = { createViewer };
})();
