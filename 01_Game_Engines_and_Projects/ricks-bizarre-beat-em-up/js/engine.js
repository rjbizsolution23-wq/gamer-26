/**
 * RICKS BIZARRE BEAT 'EM UP - Core Game Engine
 * 2.5D Depth Sorting, Camera Scrolling, Hitbox/Hurtbox Physics, Particle Systems & Game Loop
 */

class GameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        
        // Virtual resolution
        this.width = 960;
        this.height = 540;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Camera
        this.cameraX = 0;
        this.cameraLocked = false;
        this.arenaMaxX = 3200;
        this.lockRightBoundary = 960;

        // Depth / Floor bounds (Y axis movement)
        this.groundMinY = 320;
        this.groundMaxY = 500;

        // Game State
        this.state = 'TITLE'; // TITLE, STORY, PLAYING, BOSS_INTRO, VICTORY, GAMEOVER
        this.score = 0;
        this.stageIndex = 0;
        this.currentWave = 0;
        this.waveEnemiesRemaining = 0;
        this.showGoPrompt = false;
        this.goPromptTimer = 0;

        // Entities
        this.player = null;
        this.enemies = [];
        this.items = [];
        this.particles = [];
        this.projectiles = [];
        this.breakables = [];

        // Screen Effects
        this.screenShakeTime = 0;
        this.screenShakeIntensity = 0;
        this.hitStopFrames = 0;

        // Time tracking
        this.lastTime = 0;
        this.deltaTime = 0;

        // Input state
        this.keys = {};
        this.setupInputs();
    }

    setupInputs() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
                e.preventDefault();
            }
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Virtual Touch / Mouse Buttons
        const bindBtn = (id, code) => {
            const el = document.getElementById(id);
            if (!el) return;
            const press = (e) => { e.preventDefault(); this.keys[code] = true; };
            const release = (e) => { e.preventDefault(); this.keys[code] = false; };
            el.addEventListener('mousedown', press);
            el.addEventListener('mouseup', release);
            el.addEventListener('touchstart', press, {passive: false});
            el.addEventListener('touchend', release, {passive: false});
        };

        bindBtn('btn-attack', 'KeyZ');
        bindBtn('btn-jump', 'KeyX');
        bindBtn('btn-special', 'KeyC');
        bindBtn('btn-stand', 'Space');
        bindBtn('btn-block', 'KeyV');
        bindBtn('dpad-left', 'ArrowLeft');
        bindBtn('dpad-right', 'ArrowRight');
        bindBtn('dpad-up', 'ArrowUp');
        bindBtn('dpad-down', 'ArrowDown');
    }

    isDown(code, altCode) {
        return !!(this.keys[code] || (altCode && this.keys[altCode]));
    }

    shake(intensity = 6, duration = 12) {
        this.screenShakeIntensity = intensity;
        this.screenShakeTime = duration;
    }

    hitStop(frames = 5) {
        this.hitStopFrames = frames;
    }

    addParticle(x, y, text, color = '#ffd700', size = 18, isComic = true) {
        this.particles.push({
            x, y,
            text,
            color,
            size,
            isComic,
            vx: (Math.random() - 0.5) * 3,
            vy: -2.5 - Math.random() * 2,
            life: 35,
            maxLife: 35,
            scale: 0.5
        });
    }

    addSpark(x, y, color = '#ffeb3b', count = 8) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 5;
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                color,
                radius: 2 + Math.random() * 3,
                life: 18,
                maxLife: 18,
                isSpark: true
            });
        }
    }

    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            if (p.isComic) {
                p.vy += 0.08;
                if (p.scale < 1.3) p.scale += 0.1;
            } else if (p.isSpark) {
                p.vx *= 0.92;
                p.vy *= 0.92;
            }

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    drawParticles() {
        this.ctx.save();
        for (const p of this.particles) {
            const alpha = Math.max(0, p.life / p.maxLife);
            this.ctx.globalAlpha = alpha;

            if (p.isComic) {
                this.ctx.save();
                this.ctx.translate(p.x - this.cameraX, p.y);
                this.ctx.scale(p.scale, p.scale);
                this.ctx.font = `bold italic ${p.size}px 'Impact', 'Arial Black', sans-serif`;
                this.ctx.fillStyle = p.color;
                this.ctx.strokeStyle = '#000';
                this.ctx.lineWidth = 4;
                this.ctx.strokeText(p.text, 0, 0);
                this.ctx.fillText(p.text, 0, 0);
                this.ctx.restore();
            } else if (p.isSpark) {
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x - this.cameraX, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
        this.ctx.restore();
    }

    start() {
        this.lastTime = performance.now();
        const loop = (timestamp) => {
            this.deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.1);
            this.lastTime = timestamp;

            this.update();
            this.render();
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }

    update() {
        if (this.hitStopFrames > 0) {
            this.hitStopFrames--;
            return;
        }

        if (this.state === 'PLAYING' || this.state === 'BOSS_INTRO') {
            if (this.player) {
                this.player.update();
            }

            // Camera follow
            if (this.player && !this.cameraLocked) {
                const targetCamX = this.player.x - 300;
                if (targetCamX > this.cameraX) {
                    this.cameraX += (targetCamX - this.cameraX) * 0.1;
                }
                if (this.cameraX + this.width > this.lockRightBoundary) {
                    this.cameraX = this.lockRightBoundary - this.width;
                }
            }

            // Clamp player in view
            if (this.player) {
                if (this.player.x < this.cameraX + 30) this.player.x = this.cameraX + 30;
                if (this.player.x > this.cameraX + this.width - 40) this.player.x = this.cameraX + this.width - 40;
            }

            // Update projectiles
            for (let i = this.projectiles.length - 1; i >= 0; i--) {
                const proj = this.projectiles[i];
                proj.update();
                if (proj.isDead) {
                    this.projectiles.splice(i, 1);
                }
            }

            // Update breakables
            for (const b of this.breakables) {
                b.update();
            }

            // Update enemies
            for (let i = this.enemies.length - 1; i >= 0; i--) {
                const e = this.enemies[i];
                e.update();
                if (e.isDead && e.deathAnimDone) {
                    if (Math.random() < 0.5) {
                        this.spawnItem(e.x, e.y);
                    }
                    this.enemies.splice(i, 1);
                    this.waveEnemiesRemaining--;
                }
            }

            // Update items
            for (let i = this.items.length - 1; i >= 0; i--) {
                const it = this.items[i];
                it.update();
                if (it.collected || it.expired) {
                    this.items.splice(i, 1);
                }
            }

            // Check Wave progression & Camera unlock
            if (this.enemies.length === 0 && this.waveEnemiesRemaining <= 0) {
                if (this.cameraLocked) {
                    this.cameraLocked = false;
                    this.showGoPrompt = true;
                    this.goPromptTimer = 0;
                    if (window.soundManager) window.soundManager.playPowerup();
                }
            }

            if (window.stageManager) {
                window.stageManager.checkWaveTriggers();
            }

            this.updateParticles();

            if (this.screenShakeTime > 0) {
                this.screenShakeTime--;
            }
        }
    }

    spawnItem(x, y, type = null) {
        if (!type) {
            const roll = Math.random();
            if (roll < 0.35) type = 'HEALTH';
            else if (roll < 0.70) type = 'FICO_SCROLL';
            else if (roll < 0.88) type = 'CASH';
            else type = 'PRIME_CARD';
        }
        if (window.GameItem) {
            this.items.push(new window.GameItem(x, y, type));
        }
    }

    render() {
        this.ctx.save();
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Screen shake
        if (this.screenShakeTime > 0) {
            const shakeX = (Math.random() - 0.5) * this.screenShakeIntensity;
            const shakeY = (Math.random() - 0.5) * this.screenShakeIntensity;
            this.ctx.translate(shakeX, shakeY);
        }

        // Background
        if (window.stageManager) {
            window.stageManager.drawBackground(this.ctx, this.cameraX);
        }

        // Depth Sort Entities (Y coordinate)
        const renderList = [];
        if (this.player) renderList.push(this.player);
        for (const e of this.enemies) renderList.push(e);
        for (const b of this.breakables) renderList.push(b);
        for (const it of this.items) renderList.push(it);

        renderList.sort((a, b) => a.y - b.y);

        // Shadows
        for (const entity of renderList) {
            if (entity.drawShadow) entity.drawShadow(this.ctx, this.cameraX);
        }

        // Entities
        for (const entity of renderList) {
            if (entity.draw) entity.draw(this.ctx, this.cameraX);
        }

        // Projectiles
        for (const proj of this.projectiles) {
            proj.draw(this.ctx, this.cameraX);
        }

        // Foreground
        if (window.stageManager) {
            window.stageManager.drawForeground(this.ctx, this.cameraX);
        }

        // Particles
        this.drawParticles();

        // "GO ➔" flashing prompt
        if (this.showGoPrompt && !this.cameraLocked) {
            this.goPromptTimer++;
            if (Math.floor(this.goPromptTimer / 15) % 2 === 0) {
                this.ctx.save();
                this.ctx.font = '900 36px "Impact", sans-serif';
                this.ctx.fillStyle = '#ffeb3b';
                this.ctx.strokeStyle = '#d32f2f';
                this.ctx.lineWidth = 6;
                const goText = 'GO  ▶▶▶';
                this.ctx.strokeText(goText, this.width - 220, 160);
                this.ctx.fillText(goText, this.width - 220, 160);
                this.ctx.restore();
            }
        }

        this.ctx.restore();

        // HUD update
        if (window.uiManager) {
            window.uiManager.updateHUD();
        }
    }
}

window.GameEngine = GameEngine;
