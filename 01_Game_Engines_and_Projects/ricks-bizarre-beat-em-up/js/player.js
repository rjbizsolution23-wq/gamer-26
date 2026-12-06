/**
 * RICKS BIZARRE BEAT 'EM UP - Rick Jefferson Player Class
 * Procedural Sprite Animation, Combos, Briefcase Slam, Dispute Shuriken, & 850 Stand Summon
 */

class Player {
    constructor(engine, x, y) {
        this.engine = engine;
        this.x = x;
        this.y = y;
        this.z = 0; // jump height
        this.vz = 0;
        this.facing = 1; // 1 = right, -1 = left

        // Dimensions
        this.width = 48;
        this.height = 96;

        // Stats
        this.hp = 100;
        this.maxHp = 100;
        this.fico = 450; // Credit score (300 to 850)
        this.maxFico = 850;
        this.lives = 3;
        this.score = 0;
        this.invulnerable = false;
        this.invulnTimer = 0;
        this.primeBuffTimer = 0;

        // States: IDLE, WALK, JUMP, ATTACK_1, ATTACK_2, ATTACK_3, JUMP_KICK, SPECIAL, BLOCK, STAND, HURT, DOWN
        this.state = 'IDLE';
        this.stateTimer = 0;
        this.animFrame = 0;
        this.animTimer = 0;

        // Combo chain
        this.comboStep = 0;
        this.comboResetTimer = 0;

        // Combat boxes
        this.activeHitbox = null;
        this.isBlocking = false;

        // Stand summon effect
        this.standAnimTimer = 0;
        this.standActive = false;
    }

    getHurtbox() {
        return {
            x: this.x - 24,
            y: this.y - this.z - 96,
            w: 48,
            h: 96
        };
    }

    update() {
        this.animTimer++;
        this.stateTimer++;

        // Handle Invulnerability & Buffs
        if (this.invulnTimer > 0) {
            this.invulnTimer--;
            if (this.invulnTimer <= 0) this.invulnerable = false;
        }
        if (this.primeBuffTimer > 0) {
            this.primeBuffTimer--;
        }

        // Combo reset
        if (this.comboResetTimer > 0) {
            this.comboResetTimer--;
            if (this.comboResetTimer <= 0) {
                this.comboStep = 0;
            }
        }

        // Jump physics
        if (this.z > 0 || this.vz !== 0) {
            this.z += this.vz;
            this.vz -= 0.85; // Gravity
            if (this.z <= 0) {
                this.z = 0;
                this.vz = 0;
                if (this.state === 'JUMP' || this.state === 'JUMP_KICK') {
                    this.state = 'IDLE';
                    this.activeHitbox = null;
                    if (window.soundManager) window.soundManager.playHit(false);
                }
            }
        }

        // State machine
        switch (this.state) {
            case 'IDLE':
            case 'WALK':
                this.handleMovement();
                this.handleAttacks();
                break;

            case 'JUMP':
                this.handleAirMovement();
                if (this.engine.isDown('KeyZ', 'KeyJ') && !this.activeHitbox) {
                    this.state = 'JUMP_KICK';
                    this.stateTimer = 0;
                    if (window.soundManager) window.soundManager.playAttack(2);
                }
                break;

            case 'JUMP_KICK':
                this.handleAirMovement();
                this.activeHitbox = {
                    x: this.facing === 1 ? this.x : this.x - 55,
                    y: this.y - this.z - 65,
                    w: 55,
                    h: 30,
                    damage: 22,
                    knockback: 10,
                    isHeavy: true
                };
                this.checkHit();
                break;

            case 'ATTACK_1':
                if (this.stateTimer > 12) {
                    this.state = 'IDLE';
                    this.activeHitbox = null;
                } else if (this.stateTimer === 4) {
                    this.activeHitbox = {
                        x: this.facing === 1 ? this.x + 10 : this.x - 55,
                        y: this.y - 75,
                        w: 45,
                        h: 25,
                        damage: 12,
                        knockback: 3,
                        isHeavy: false
                    };
                    this.checkHit();
                }
                break;

            case 'ATTACK_2':
                if (this.stateTimer > 14) {
                    this.state = 'IDLE';
                    this.activeHitbox = null;
                } else if (this.stateTimer === 4) {
                    this.activeHitbox = {
                        x: this.facing === 1 ? this.x + 15 : this.x - 65,
                        y: this.y - 72,
                        w: 50,
                        h: 28,
                        damage: 16,
                        knockback: 5,
                        isHeavy: false
                    };
                    this.checkHit();
                }
                break;

            case 'ATTACK_3': // Briefcase Slam
                if (this.stateTimer > 22) {
                    this.state = 'IDLE';
                    this.activeHitbox = null;
                } else if (this.stateTimer === 8) {
                    this.activeHitbox = {
                        x: this.facing === 1 ? this.x + 10 : this.x - 75,
                        y: this.y - 65,
                        w: 65,
                        h: 45,
                        damage: 28,
                        knockback: 14,
                        isHeavy: true
                    };
                    this.checkHit();
                }
                break;

            case 'SPECIAL': // Dispute Shuriken
                if (this.stateTimer === 8) {
                    this.fireDisputeShuriken();
                }
                if (this.stateTimer > 20) {
                    this.state = 'IDLE';
                }
                break;

            case 'BLOCK':
                this.isBlocking = this.engine.isDown('KeyV', 'KeyI');
                if (!this.isBlocking) {
                    this.state = 'IDLE';
                }
                break;

            case 'STAND':
                this.standAnimTimer++;
                if (this.standAnimTimer === 25) {
                    this.triggerStandLaser();
                }
                if (this.standAnimTimer > 65) {
                    this.state = 'IDLE';
                    this.standActive = false;
                }
                break;

            case 'HURT':
                if (this.stateTimer > 18) {
                    this.state = 'IDLE';
                }
                break;

            case 'DOWN':
                if (this.stateTimer > 45) {
                    this.state = 'IDLE';
                    this.invulnerable = true;
                    this.invulnTimer = 60;
                }
                break;
        }

        // Check pickup collisions with items
        this.checkItemPickups();
    }

    handleMovement() {
        let vx = 0;
        let vy = 0;
        const speed = this.primeBuffTimer > 0 ? 5.5 : 4.0;

        if (this.engine.isDown('ArrowLeft', 'KeyA')) {
            vx = -speed;
            this.facing = -1;
        }
        if (this.engine.isDown('ArrowRight', 'KeyD')) {
            vx = speed;
            this.facing = 1;
        }
        if (this.engine.isDown('ArrowUp', 'KeyW')) {
            vy = -speed * 0.7;
        }
        if (this.engine.isDown('ArrowDown', 'KeyS')) {
            vy = speed * 0.7;
        }

        if (vx !== 0 || vy !== 0) {
            this.x += vx;
            this.y += vy;
            this.state = 'WALK';
            if (this.animTimer % 8 === 0) {
                this.animFrame = (this.animFrame + 1) % 4;
            }
        } else {
            this.state = 'IDLE';
            this.animFrame = 0;
        }

        // Clamp Y in 2.5D depth walking bounds
        this.y = Math.max(this.engine.groundMinY, Math.min(this.engine.groundMaxY, this.y));
    }

    handleAirMovement() {
        let vx = 0;
        const speed = 3.5;
        if (this.engine.isDown('ArrowLeft', 'KeyA')) {
            vx = -speed;
            this.facing = -1;
        }
        if (this.engine.isDown('ArrowRight', 'KeyD')) {
            vx = speed;
            this.facing = 1;
        }
        this.x += vx;
    }

    handleAttacks() {
        // Jump
        if (this.engine.isDown('KeyX', 'KeyK') && this.z === 0) {
            this.state = 'JUMP';
            this.vz = 14;
            this.stateTimer = 0;
            if (window.soundManager) window.soundManager.playJump();
            return;
        }

        // Block
        if (this.engine.isDown('KeyV', 'KeyI')) {
            this.state = 'BLOCK';
            this.isBlocking = true;
            this.stateTimer = 0;
            return;
        }

        // Stand Summon (Super)
        if (this.engine.isDown('Space', 'KeyU') && this.fico >= 650) {
            this.state = 'STAND';
            this.standActive = true;
            this.standAnimTimer = 0;
            this.fico = Math.max(300, this.fico - 150);
            if (window.soundManager) window.soundManager.playStandSummon();
            this.engine.shake(10, 30);
            this.engine.addParticle(this.x, this.y - 120, '「THE EMANCIPATOR」', '#ffd700', 26);
            return;
        }

        // Special Dispute Shuriken
        if (this.engine.isDown('KeyC', 'KeyL')) {
            this.state = 'SPECIAL';
            this.stateTimer = 0;
            if (window.soundManager) window.soundManager.playSpecial();
            return;
        }

        // Attack combo
        if (this.engine.isDown('KeyZ', 'KeyJ')) {
            this.comboResetTimer = 25;
            if (this.comboStep === 0) {
                this.state = 'ATTACK_1';
                this.comboStep = 1;
                this.stateTimer = 0;
                if (window.soundManager) window.soundManager.playAttack(1);
            } else if (this.comboStep === 1) {
                this.state = 'ATTACK_2';
                this.comboStep = 2;
                this.stateTimer = 0;
                if (window.soundManager) window.soundManager.playAttack(2);
            } else if (this.comboStep === 2) {
                this.state = 'ATTACK_3';
                this.comboStep = 0;
                this.stateTimer = 0;
                if (window.soundManager) window.soundManager.playAttack(3);
            }
        }
    }

    fireDisputeShuriken() {
        const proj = new DisputeShuriken(
            this.engine,
            this.facing === 1 ? this.x + 25 : this.x - 25,
            this.y - 65,
            this.facing
        );
        this.engine.projectiles.push(proj);
    }

    triggerStandLaser() {
        this.engine.shake(14, 40);
        if (window.soundManager) window.soundManager.playExplosion();

        // Screen-clearing laser hits all enemies on screen
        for (const enemy of this.engine.enemies) {
            if (enemy.isDead) continue;
            enemy.takeDamage(85, this.x < enemy.x ? 1 : -1, true);
            this.engine.addParticle(enemy.x, enemy.y - 60, 'PURGED §1681!', '#00e5ff', 24);
        }

        // Also hit breakables
        for (const b of this.engine.breakables) {
            b.destroy();
        }
    }

    checkHit() {
        if (!this.activeHitbox) return;

        // Check enemies
        this.engine.checkHitboxes(this, this.engine.enemies, (att, target) => {
            const mult = this.primeBuffTimer > 0 ? 1.8 : 1.0;
            const finalDamage = Math.round(att.activeHitbox.damage * mult);
            target.takeDamage(finalDamage, this.facing, att.activeHitbox.isHeavy);

            // Hit effects
            this.engine.shake(att.activeHitbox.isHeavy ? 6 : 3, 8);
            this.engine.hitStop(att.activeHitbox.isHeavy ? 6 : 3);
            this.engine.addSpark(target.x, target.y - 60, '#ffea00', 10);

            const comicTexts = ['POW!', 'FCRA!', '609 HIT!', 'INJUNCTION!', 'AUDITED!'];
            const txt = att.activeHitbox.isHeavy ? 'SLOOOSH!' : comicTexts[Math.floor(Math.random() * comicTexts.length)];
            this.engine.addParticle(target.x, target.y - 80, txt, '#ffd700', att.activeHitbox.isHeavy ? 24 : 18);

            // Score and FICO boost
            this.score += 150;
            this.fico = Math.min(this.maxFico, this.fico + 2);
        });

        // Check breakable items (trash cans, filing cabinets)
        this.engine.checkHitboxes(this, this.engine.breakables, (att, b) => {
            b.destroy();
            this.engine.shake(4, 8);
            this.engine.addSpark(b.x, b.y - 40, '#fff', 8);
        });
    }

    takeDamage(damage, fromDirection) {
        if (this.invulnerable || this.primeBuffTimer > 0) return;

        if (this.isBlocking) {
            // Statutory block parry!
            if (window.soundManager) window.soundManager.playHit(true);
            this.engine.addParticle(this.x, this.y - 80, 'STATUTORY SHIELD!', '#00e5ff', 20);
            this.engine.addSpark(this.x, this.y - 60, '#00e5ff', 12);
            this.engine.shake(3, 6);
            return;
        }

        this.hp -= damage;
        this.fico = Math.max(300, this.fico - 8);
        if (window.soundManager) window.soundManager.playHurt();

        if (this.hp <= 0) {
            this.hp = 0;
            this.lives--;
            this.state = 'DOWN';
            this.stateTimer = 0;
            this.engine.shake(8, 20);
            this.engine.addParticle(this.x, this.y - 70, 'COLLECTION ATTEMPT!', '#ff1744', 22);

            if (this.lives < 0) {
                // Game Over
                if (window.uiManager) window.uiManager.triggerGameOver();
            } else {
                // Respawn with full HP
                this.hp = this.maxHp;
            }
        } else {
            this.state = 'HURT';
            this.stateTimer = 0;
            this.x += fromDirection * 12;
            this.engine.shake(4, 10);
            this.engine.addParticle(this.x, this.y - 70, 'DEROGATORY!', '#ff5252', 18);
        }
    }

    checkItemPickups() {
        for (const item of this.engine.items) {
            if (item.collected) continue;
            const dist = Math.hypot(this.x - item.x, this.y - item.y);
            if (dist < 38) {
                item.collect(this);
            }
        }
    }

    drawShadow(ctx, cameraX) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(this.x - cameraX, this.y, 22, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    draw(ctx, cameraX) {
        const screenX = this.x - cameraX;
        const screenY = this.y - this.z;

        ctx.save();
        ctx.translate(screenX, screenY);
        ctx.scale(this.facing, 1);

        // Flashing when invulnerable
        if (this.invulnerable && Math.floor(this.animTimer / 4) % 2 === 0) {
            ctx.globalAlpha = 0.4;
        }

        // Prime Card aura
        if (this.primeBuffTimer > 0) {
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 18;
        }

        // Draw Stand if active
        if (this.standActive) {
            this.drawStand(ctx);
        }

        // Procedural Sprite: Rick Jefferson (Purple suit, shades, fedora, briefcase)
        this.drawRickProcedural(ctx);

        ctx.restore();
    }

    drawStand(ctx) {
        ctx.save();
        ctx.translate(-20, -115);
        ctx.globalAlpha = 0.85 + Math.sin(this.standAnimTimer * 0.3) * 0.15;

        // Golden Astral Aura
        const grad = ctx.createRadialGradient(0, 40, 10, 0, 40, 70);
        grad.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
        grad.addColorStop(1, 'rgba(255, 111, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 40, 75, 0, Math.PI * 2);
        ctx.fill();

        // Stand Torso & Armor
        ctx.fillStyle = '#ffb300';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.rect(-30, 0, 60, 80);
        ctx.fill();
        ctx.stroke();

        // Stand Head & Horns
        ctx.fillStyle = '#ffe082';
        ctx.beginPath();
        ctx.arc(0, -15, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Stand 850 Emblem
        ctx.fillStyle = '#d32f2f';
        ctx.font = '900 16px "Arial Black"';
        ctx.fillText('850', -15, 45);

        // Stand Sunglasses
        ctx.fillStyle = '#212121';
        ctx.fillRect(-14, -18, 28, 8);

        // Stand Laser charging beam
        if (this.standAnimTimer >= 22 && this.standAnimTimer <= 38) {
            ctx.fillStyle = '#00e5ff';
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 25;
            ctx.fillRect(10, -15, 800, 30);
            ctx.fillStyle = '#fff';
            ctx.fillRect(10, -8, 800, 16);
        }

        ctx.restore();
    }

    drawRickProcedural(ctx) {
        // Legs & Shoes (Wingtip shoes, black dress pants)
        let legOffset = 0;
        if (this.state === 'WALK') {
            legOffset = Math.sin(this.animTimer * 0.4) * 8;
        }

        // Left Leg
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(-12 - legOffset, -35, 10, 35);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-14 - legOffset, -6, 14, 6);

        // Right Leg
        ctx.fillStyle = '#262626';
        ctx.fillRect(2 + legOffset, -35, 10, 35);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0 + legOffset, -6, 14, 6);

        // Regal Purple Trenchcoat / Suit Body
        ctx.fillStyle = '#4a148c'; // Deep royal purple
        ctx.strokeStyle = '#ffd700'; // Gold trim
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-18, -80, 36, 50, 4);
        ctx.fill();
        ctx.stroke();

        // Gold Buttons & Tie
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(0, -68, 2.5, 0, Math.PI * 2);
        ctx.arc(0, -58, 2.5, 0, Math.PI * 2);
        ctx.arc(0, -48, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Gold Chain with $
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -70, 7, 0, Math.PI);
        ctx.stroke();

        // Arms & Briefcase
        if (this.state === 'ATTACK_1' || this.state === 'ATTACK_2') {
            // Punching arm extended
            ctx.fillStyle = '#4a148c';
            ctx.fillRect(6, -72, 32, 11);
            ctx.fillStyle = '#8d5524'; // Hand
            ctx.beginPath();
            ctx.arc(42, -66, 6, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.state === 'ATTACK_3') {
            // Heavy Briefcase Slam Swing
            ctx.save();
            ctx.translate(14, -65);
            ctx.rotate(Math.PI * 0.45);
            // Arm
            ctx.fillStyle = '#4a148c';
            ctx.fillRect(0, -5, 24, 10);
            // Briefcase
            ctx.fillStyle = '#3e2723';
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 2;
            ctx.fillRect(24, -18, 36, 26);
            ctx.strokeRect(24, -18, 36, 26);
            ctx.restore();
        } else {
            // Normal Arm holding briefcase
            ctx.fillStyle = '#4a148c';
            ctx.fillRect(-6, -72, 12, 30);
            // Hand
            ctx.fillStyle = '#8d5524';
            ctx.beginPath();
            ctx.arc(0, -42, 5, 0, Math.PI * 2);
            ctx.fill();

            // Leather Briefcase with brass buckles
            ctx.fillStyle = '#4e342e';
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 1.5;
            ctx.fillRect(4, -46, 22, 18);
            ctx.strokeRect(4, -46, 22, 18);
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(12, -49, 6, 4); // Handle
        }

        // Head & Face
        ctx.fillStyle = '#8d5524'; // Handsome dark complexion
        ctx.beginPath();
        ctx.arc(0, -88, 11, 0, Math.PI * 2);
        ctx.fill();

        // Dark Sunglasses with reflection
        ctx.fillStyle = '#111';
        ctx.fillRect(-1, -91, 12, 5);
        ctx.fillStyle = '#00e5ff';
        ctx.fillRect(2, -90, 4, 1.5); // Neon glint

        // Mustache / Goatee
        ctx.fillStyle = '#212121';
        ctx.fillRect(3, -83, 6, 2.5);

        // Purple Fedora with Gold Ribbon & White Feather
        ctx.fillStyle = '#4a148c';
        ctx.beginPath();
        ctx.ellipse(0, -96, 17, 4, 0, 0, Math.PI * 2); // Brim
        ctx.fill();
        ctx.fillRect(-11, -107, 22, 12); // Crown
        // Gold Ribbon
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(-11, -98, 22, 3);
        // Feather
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(8, -98);
        ctx.lineTo(16, -112);
        ctx.lineTo(12, -98);
        ctx.fill();

        // Statutory Shield (when blocking)
        if (this.state === 'BLOCK') {
            ctx.save();
            ctx.strokeStyle = '#00e5ff';
            ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(20, -50, 42, -Math.PI * 0.45, Math.PI * 0.45);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#00e5ff';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText('§ 1681', 8, -48);
            ctx.restore();
        }
    }
}

// Projectile: Spinning Dispute Letter Shuriken
class DisputeShuriken {
    constructor(engine, x, y, dir) {
        this.engine = engine;
        this.x = x;
        this.y = y;
        this.dir = dir;
        this.speed = 11;
        this.angle = 0;
        this.life = 70;
        this.isDead = false;
        this.w = 32;
        this.h = 22;
    }

    update() {
        this.x += this.speed * this.dir;
        this.angle += 0.35;
        this.life--;

        // Check enemy hits
        for (const enemy of this.engine.enemies) {
            if (enemy.isDead) continue;
            const dist = Math.hypot(this.x - enemy.x, this.y - (enemy.y - 50));
            if (dist < 42) {
                enemy.takeDamage(26, this.dir, false);
                this.engine.shake(3, 6);
                this.engine.addSpark(this.x, this.y, '#00e5ff', 8);
                this.engine.addParticle(this.x, this.y - 20, 'DISPUTED!', '#00e5ff', 18);
                this.isDead = true;
                break;
            }
        }

        if (this.life <= 0) {
            this.isDead = true;
        }
    }

    draw(ctx, cameraX) {
        ctx.save();
        ctx.translate(this.x - cameraX, this.y);
        ctx.rotate(this.angle);

        // Glowing Certified Mail Envelope
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 12;
        ctx.fillRect(-16, -11, 32, 22);
        ctx.strokeRect(-16, -11, 32, 22);

        // Red Certified Stamp
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(4, -8, 8, 8);

        ctx.restore();
    }
}

window.Player = Player;
window.DisputeShuriken = DisputeShuriken;
