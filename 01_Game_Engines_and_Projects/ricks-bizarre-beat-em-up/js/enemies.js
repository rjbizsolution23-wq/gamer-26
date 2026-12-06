/**
 * RICKS BIZARRE BEAT 'EM UP - Enemy AI & Boss Hierarchy
 * Zombie Debt Collectors, Late Payment Imps, Bureau Guards & Bureau Bosses
 */

class BaseEnemy {
    constructor(engine, x, y, name, maxHp, speed) {
        this.engine = engine;
        this.x = x;
        this.y = y;
        this.z = 0;
        this.vz = 0;
        this.name = name;
        this.hp = maxHp;
        this.maxHp = maxHp;
        this.speed = speed;
        this.facing = -1;

        // States: IDLE, CHASE, ATTACK, HURT, DOWN, DEAD
        this.state = 'CHASE';
        this.stateTimer = 0;
        this.animTimer = 0;
        this.animFrame = 0;

        this.width = 44;
        this.height = 84;
        this.isDead = false;
        this.deathAnimDone = false;
        this.deathTimer = 0;
        this.isBoss = false;

        this.activeHitbox = null;
        this.attackCooldown = Math.floor(Math.random() * 40);
    }

    getHurtbox() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.z - this.height,
            w: this.width,
            h: this.height
        };
    }

    update() {
        this.animTimer++;
        this.stateTimer++;
        if (this.attackCooldown > 0) this.attackCooldown--;

        // Dead state
        if (this.isDead) {
            this.deathTimer++;
            if (this.deathTimer > 35) {
                this.deathAnimDone = true;
            }
            return;
        }

        // Jump / fall physics
        if (this.z > 0 || this.vz !== 0) {
            this.z += this.vz;
            this.vz -= 0.8;
            if (this.z <= 0) {
                this.z = 0;
                this.vz = 0;
            }
        }

        const player = this.engine.player;
        if (!player) return;

        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy);

        // Turn towards player
        if (this.state !== 'HURT' && this.state !== 'DOWN') {
            this.facing = dx > 0 ? 1 : -1;
        }

        switch (this.state) {
            case 'IDLE':
            case 'CHASE':
                if (dist > 55) {
                    const angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * this.speed;
                    this.y += Math.sin(angle) * (this.speed * 0.65);
                    this.y = Math.max(this.engine.groundMinY, Math.min(this.engine.groundMaxY, this.y));
                    this.state = 'CHASE';
                } else {
                    // Close enough to attack
                    if (this.attackCooldown <= 0) {
                        this.startAttack();
                    } else {
                        this.state = 'IDLE';
                    }
                }
                break;

            case 'ATTACK':
                this.handleAttack();
                break;

            case 'HURT':
                if (this.stateTimer > 18) {
                    this.state = 'CHASE';
                }
                break;

            case 'DOWN':
                if (this.stateTimer > 40) {
                    this.state = 'CHASE';
                }
                break;
        }
    }

    startAttack() {
        this.state = 'ATTACK';
        this.stateTimer = 0;
        this.attackCooldown = 50 + Math.floor(Math.random() * 30);
    }

    handleAttack() {
        if (this.stateTimer === 14) {
            this.activeHitbox = {
                x: this.facing === 1 ? this.x : this.x - 45,
                y: this.y - 70,
                w: 45,
                h: 35,
                damage: 10
            };
            this.checkHitPlayer();
        }
        if (this.stateTimer > 28) {
            this.state = 'CHASE';
            this.activeHitbox = null;
        }
    }

    checkHitPlayer() {
        if (!this.activeHitbox) return;
        const player = this.engine.player;
        if (!player || player.invulnerable) return;

        const pBounds = player.getHurtbox();
        const hb = this.activeHitbox;
        const yDiff = Math.abs(this.y - player.y);

        if (
            yDiff <= 28 &&
            hb.x < pBounds.x + pBounds.w &&
            hb.x + hb.w > pBounds.x &&
            hb.y < pBounds.y + pBounds.h &&
            hb.y + hb.h > pBounds.y
        ) {
            player.takeDamage(hb.damage, this.facing);
        }
    }

    takeDamage(damage, fromDir, isKnockdown = false) {
        if (this.isDead) return;

        this.hp -= damage;
        if (window.soundManager) window.soundManager.playHit(isKnockdown);

        if (this.hp <= 0) {
            this.hp = 0;
            this.isDead = true;
            this.deathTimer = 0;
            this.vz = 8;
            this.x += fromDir * 25;
            this.engine.addParticle(this.x, this.y - 50, 'DELETED!', '#00e5ff', 24);
            if (this.isBoss && window.stageManager) {
                window.stageManager.onBossDefeated();
            }
        } else if (isKnockdown) {
            this.state = 'DOWN';
            this.stateTimer = 0;
            this.vz = 7;
            this.x += fromDir * 20;
        } else {
            this.state = 'HURT';
            this.stateTimer = 0;
            this.x += fromDir * 8;
        }
    }

    drawShadow(ctx, cameraX) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(this.x - cameraX, this.y, 20, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    draw(ctx, cameraX) {
        const screenX = this.x - cameraX;
        const screenY = this.y - this.z;

        ctx.save();
        ctx.translate(screenX, screenY);
        ctx.scale(this.facing, 1);

        if (this.isDead) {
            ctx.globalAlpha = Math.max(0, 1 - this.deathTimer / 35);
        }

        this.renderSpecific(ctx);

        ctx.restore();

        // Draw Health Bar above head
        if (!this.isDead && this.hp < this.maxHp) {
            this.drawHealthBar(ctx, screenX, screenY - this.height - 14);
        }
    }

    drawHealthBar(ctx, sx, sy) {
        const barW = this.isBoss ? 80 : 36;
        const barH = 5;
        const pct = Math.max(0, this.hp / this.maxHp);

        ctx.save();
        ctx.fillStyle = '#212121';
        ctx.fillRect(sx - barW / 2 - 1, sy - 1, barW + 2, barH + 2);
        ctx.fillStyle = this.isBoss ? '#e53935' : '#ffb300';
        ctx.fillRect(sx - barW / 2, sy, barW * pct, barH);
        ctx.restore();
    }
}

// 1. Zombie Debt Collector
class ZombieCollector extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'Zombie Collector', 42, 2.2);
    }

    renderSpecific(ctx) {
        // Tattered gray suit
        ctx.fillStyle = '#455a64';
        ctx.fillRect(-14, -68, 28, 42);
        // Tie
        ctx.fillStyle = '#d32f2f';
        ctx.fillRect(-2, -65, 4, 20);

        // Legs
        ctx.fillStyle = '#263238';
        ctx.fillRect(-12, -26, 9, 26);
        ctx.fillRect(3, -26, 9, 26);

        // Pale Zombie Face & Bloodshot Eyes
        ctx.fillStyle = '#90a4ae';
        ctx.beginPath();
        ctx.arc(0, -78, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff1744';
        ctx.fillRect(2, -81, 4, 3);

        // Arm holding Phone / Collection Notice
        if (this.state === 'ATTACK') {
            ctx.fillStyle = '#455a64';
            ctx.fillRect(6, -62, 26, 8);
            ctx.fillStyle = '#ffffff'; // Notice
            ctx.fillRect(26, -68, 16, 20);
        } else {
            ctx.fillStyle = '#455a64';
            ctx.fillRect(2, -62, 10, 24);
        }
    }
}

// 2. Late Payment Imp
class LatePaymentImp extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'Late Payment Imp', 32, 3.8);
        this.height = 56;
        this.width = 36;
    }

    renderSpecific(ctx) {
        // Red Demonic Imp with Calendar Armor
        ctx.fillStyle = '#d50000';
        ctx.beginPath();
        ctx.arc(0, -38, 16, 0, Math.PI * 2);
        ctx.fill();

        // Horns
        ctx.fillStyle = '#ffeb3b';
        ctx.beginPath();
        ctx.moveTo(-10, -50); ctx.lineTo(-14, -62); ctx.lineTo(-6, -50);
        ctx.moveTo(10, -50); ctx.lineTo(14, -62); ctx.lineTo(6, -50);
        ctx.fill();

        // Calendar Chestplate "30 DAYS"
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-12, -34, 24, 18);
        ctx.fillStyle = '#d50000';
        ctx.font = 'bold 8px sans-serif';
        ctx.fillText('30 LATE', -11, -22);

        // Claws
        ctx.fillStyle = '#ff1744';
        if (this.state === 'ATTACK') {
            ctx.fillRect(10, -32, 18, 8);
        } else {
            ctx.fillRect(4, -28, 8, 14);
        }
    }
}

// 3. Bureau Guard
class BureauGuard extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'Bureau Guard', 80, 2.0);
    }

    renderSpecific(ctx) {
        // Dark Blue Uniform
        ctx.fillStyle = '#0d47a1';
        ctx.fillRect(-16, -72, 32, 45);

        // Guard Helmet
        ctx.fillStyle = '#1565c0';
        ctx.beginPath();
        ctx.arc(0, -82, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffeb3b';
        ctx.fillRect(-4, -84, 8, 6); // Badge

        // Legs
        ctx.fillStyle = '#0a2e66';
        ctx.fillRect(-14, -27, 10, 27);
        ctx.fillRect(4, -27, 10, 27);

        // Riot Shield labeled "FRIVOLOUS CLAIM"
        ctx.fillStyle = 'rgba(200, 230, 255, 0.85)';
        ctx.strokeStyle = '#37474f';
        ctx.lineWidth = 3;
        ctx.fillRect(8, -75, 14, 60);
        ctx.strokeRect(8, -75, 14, 60);

        ctx.save();
        ctx.fillStyle = '#d32f2f';
        ctx.font = '900 7px sans-serif';
        ctx.rotate(Math.PI / 2);
        ctx.fillText('FRIVOLOUS', -65, -11);
        ctx.restore();
    }
}

// BOSS 1: The Frivolous Stall Master (Stage 1)
class BossFrivolous extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'The Frivolous Stall Master', 220, 2.4);
        this.isBoss = true;
        this.width = 55;
        this.height = 95;
    }

    startAttack() {
        this.state = 'ATTACK';
        this.stateTimer = 0;
        this.attackCooldown = 45;
        // Boss summons a minion occasionally
        if (Math.random() < 0.4 && this.engine.enemies.length < 5) {
            this.engine.enemies.push(new ZombieCollector(this.engine, this.x + 80, this.y));
            this.engine.addParticle(this.x + 80, this.y - 40, 'STALL SUMMON!', '#ff1744', 18);
        }
    }

    renderSpecific(ctx) {
        // Red Pinstripe Mob Suit
        ctx.fillStyle = '#b71c1c';
        ctx.fillRect(-22, -80, 44, 52);

        // Gold Tie & Pocket Square
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(-3, -75, 6, 26);

        // Fedora
        ctx.fillStyle = '#b71c1c';
        ctx.beginPath();
        ctx.ellipse(0, -96, 22, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-14, -110, 28, 16);

        // Face & Cigar
        ctx.fillStyle = '#d7ccc8';
        ctx.beginPath();
        ctx.arc(0, -88, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff5722'; // Cigar tip
        ctx.fillRect(8, -84, 6, 3);

        // Attack: Throwing Rejection Letters
        if (this.state === 'ATTACK') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(16, -75, 20, 14);
            ctx.fillStyle = '#d32f2f';
            ctx.font = 'bold 8px sans-serif';
            ctx.fillText('STALL', 17, -65);
        }
    }
}

// BOSS 2: e-OSCAR AI Core (Stage 2)
class BossEOSCAR extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'e-OSCAR AI Mainframe', 300, 2.0);
        this.isBoss = true;
        this.width = 65;
        this.height = 100;
        this.laserCharge = 0;
    }

    update() {
        super.update();
        // Floating hover motion
        this.z = 25 + Math.sin(this.animTimer * 0.08) * 15;
    }

    renderSpecific(ctx) {
        // Floating Chrome Robot Core with Glowing Red Ocular Scanner
        ctx.fillStyle = '#37474f';
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-30, -90, 60, 70, 8);
        ctx.fill();
        ctx.stroke();

        // Ocular Red Scanner
        ctx.fillStyle = '#ff1744';
        ctx.shadowColor = '#ff1744';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(0, -60, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(Math.sin(this.animTimer * 0.15) * 5, -60, 5, 0, Math.PI * 2);
        ctx.fill();

        // Text display on chest
        ctx.fillStyle = '#00e5ff';
        ctx.font = '900 10px monospace';
        ctx.fillText('e-OSCAR', -22, -32);
        ctx.fillText('CODE: 110', -24, -20);
    }
}

// BOSS 3: The Equi-Titan (Stage 3 Final Boss)
class BossEquiTitan extends BaseEnemy {
    constructor(engine, x, y) {
        super(engine, x, y, 'The Equi-Titan Overlord', 420, 1.8);
        this.isBoss = true;
        this.width = 75;
        this.height = 120;
    }

    startAttack() {
        this.state = 'ATTACK';
        this.stateTimer = 0;
        this.attackCooldown = 55;
        this.engine.shake(8, 15);
    }

    handleAttack() {
        if (this.stateTimer === 18) {
            this.activeHitbox = {
                x: this.facing === 1 ? this.x : this.x - 70,
                y: this.y - 95,
                w: 70,
                h: 60,
                damage: 24
            };
            this.checkHitPlayer();
            this.engine.shake(10, 20);
            if (window.soundManager) window.soundManager.playExplosion();
            this.engine.addParticle(this.x, this.y - 40, 'PREDATORY SLAM!', '#d50000', 24);
        }
        if (this.stateTimer > 38) {
            this.state = 'CHASE';
            this.activeHitbox = null;
        }
    }

    renderSpecific(ctx) {
        // Colossal Stone Vault Armor with Golden Bureau Emblems
        ctx.fillStyle = '#212121';
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-36, -115, 72, 80, 6);
        ctx.fill();
        ctx.stroke();

        // Huge Golden Shoulders
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(-45, -125, 20, 25);
        ctx.fillRect(25, -125, 20, 25);

        // Vault Door Wheel on Chest
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -75, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-18, -75); ctx.lineTo(18, -75);
        ctx.moveTo(0, -93); ctx.lineTo(0, -57);
        ctx.stroke();

        // Titan Helmet & Glowing Yellow Eyes
        ctx.fillStyle = '#424242';
        ctx.fillRect(-18, -135, 36, 24);
        ctx.fillStyle = '#ffea00';
        ctx.fillRect(-10, -128, 7, 5);
        ctx.fillRect(3, -128, 7, 5);
    }
}

window.BaseEnemy = BaseEnemy;
window.ZombieCollector = ZombieCollector;
window.LatePaymentImp = LatePaymentImp;
window.BureauGuard = BureauGuard;
window.BossFrivolous = BossFrivolous;
window.BossEOSCAR = BossEOSCAR;
window.BossEquiTitan = BossEquiTitan;
