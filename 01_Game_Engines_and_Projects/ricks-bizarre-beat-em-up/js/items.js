/**
 * RICKS BIZARRE BEAT 'EM UP - Items & Breakables
 * Certified Mail Health Packs, Metro 2 Audit Scrolls, Prime Cards, & Breakable Props
 */

class GameItem {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type; // HEALTH, FICO_SCROLL, CASH, PRIME_CARD
        this.collected = false;
        this.expired = false;
        this.life = 600; // ~10 seconds before despawn
        this.bobOffset = 0;
        this.timer = Math.random() * 100;
    }

    update() {
        this.timer += 0.08;
        this.bobOffset = Math.sin(this.timer) * 5;
        this.life--;
        if (this.life <= 0) {
            this.expired = true;
        }
    }

    collect(player) {
        if (this.collected) return;
        this.collected = true;

        switch (this.type) {
            case 'HEALTH':
                player.hp = Math.min(player.maxHp, player.hp + 35);
                player.engine.addParticle(this.x, this.y - 30, '+35 HP (CERTIFIED)', '#00e676', 20);
                if (window.soundManager) window.soundManager.playPowerup();
                break;

            case 'FICO_SCROLL':
                player.fico = Math.min(player.maxFico, player.fico + 50);
                player.score += 300;
                player.engine.addParticle(this.x, this.y - 30, '+50 FICO METRO 2®', '#ffd700', 22);
                if (window.soundManager) window.soundManager.playPowerup();
                break;

            case 'CASH':
                player.score += 800;
                player.engine.addParticle(this.x, this.y - 30, '+$800 LIQUIDITY', '#76ff03', 20);
                if (window.soundManager) window.soundManager.playPowerup();
                break;

            case 'PRIME_CARD':
                player.primeBuffTimer = 600; // 10 seconds of 2x damage & hyper speed
                player.score += 1500;
                player.engine.addParticle(this.x, this.y - 40, '★ PRIME 850 AURA ★', '#ffd700', 24);
                if (window.soundManager) window.soundManager.playPowerup();
                break;
        }
    }

    drawShadow(ctx, cameraX) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.beginPath();
        ctx.ellipse(this.x - cameraX, this.y, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    draw(ctx, cameraX) {
        const drawX = this.x - cameraX;
        const drawY = this.y + this.bobOffset - 12;

        ctx.save();
        ctx.translate(drawX, drawY);

        // Blinking before despawn
        if (this.life < 120 && Math.floor(this.life / 6) % 2 === 0) {
            ctx.globalAlpha = 0.3;
        }

        switch (this.type) {
            case 'HEALTH':
                // Green Certified Mail Slip
                ctx.fillStyle = '#00c853';
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 1.5;
                ctx.shadowColor = '#00e676';
                ctx.shadowBlur = 10;
                ctx.fillRect(-12, -10, 24, 20);
                ctx.strokeRect(-12, -10, 24, 20);
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 9px sans-serif';
                ctx.fillText('MAIL', -11, 4);
                break;

            case 'FICO_SCROLL':
                // Golden Metro 2 Audit Dossier
                ctx.fillStyle = '#ffd700';
                ctx.strokeStyle = '#b78103';
                ctx.lineWidth = 2;
                ctx.shadowColor = '#ffd700';
                ctx.shadowBlur = 12;
                ctx.fillRect(-14, -12, 28, 24);
                ctx.strokeRect(-14, -12, 28, 24);
                ctx.fillStyle = '#111';
                ctx.font = '900 8px sans-serif';
                ctx.fillText('METRO', -12, -1);
                ctx.fillText('2®', -5, 8);
                break;

            case 'CASH':
                // Crisp Stacks of Cash
                ctx.fillStyle = '#2e7d32';
                ctx.strokeStyle = '#a5d6a7';
                ctx.lineWidth = 1.5;
                ctx.fillRect(-14, -8, 28, 16);
                ctx.strokeRect(-14, -8, 28, 16);
                ctx.fillStyle = '#a5d6a7';
                ctx.font = '900 12px sans-serif';
                ctx.fillText('$', -3, 5);
                break;

            case 'PRIME_CARD':
                // Glowing Black Onyx Credit Card
                ctx.fillStyle = '#111';
                ctx.strokeStyle = '#ffd700';
                ctx.lineWidth = 2;
                ctx.shadowColor = '#ffd700';
                ctx.shadowBlur = 15;
                ctx.fillRect(-16, -10, 32, 20);
                ctx.strokeRect(-16, -10, 32, 20);
                ctx.fillStyle = '#ffd700';
                ctx.fillRect(-12, -4, 6, 8); // Gold Chip
                ctx.font = '700 7px sans-serif';
                ctx.fillText('PRIME', 0, 4);
                break;
        }

        ctx.restore();
    }
}

class BreakableProp {
    constructor(engine, x, y, type = 'TRASH_CAN') {
        this.engine = engine;
        this.x = x;
        this.y = y;
        this.type = type; // 'TRASH_CAN' or 'FILING_CABINET'
        this.hp = type === 'FILING_CABINET' ? 2 : 1;
        this.isDead = false;
        this.width = type === 'FILING_CABINET' ? 44 : 32;
        this.height = type === 'FILING_CABINET' ? 68 : 46;
    }

    getHurtbox() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height,
            w: this.width,
            h: this.height
        };
    }

    update() {}

    destroy() {
        if (this.isDead) return;
        this.hp--;
        if (this.hp <= 0) {
            this.isDead = true;
            const idx = this.engine.breakables.indexOf(this);
            if (idx !== -1) this.engine.breakables.splice(idx, 1);

            if (window.soundManager) window.soundManager.playExplosion();
            this.engine.addParticle(this.x, this.y - 30, 'SMASH!', '#ffeb3b', 20);

            // Always drop a helpful item
            const itemType = this.type === 'FILING_CABINET' ? 'FICO_SCROLL' : 'HEALTH';
            this.engine.spawnItem(this.x, this.y, itemType);
        } else {
            if (window.soundManager) window.soundManager.playHit(false);
            this.engine.addParticle(this.x, this.y - 30, 'DENT!', '#fff', 16);
        }
    }

    drawShadow(ctx, cameraX) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(this.x - cameraX, this.y, this.width * 0.45, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    draw(ctx, cameraX) {
        const drawX = this.x - cameraX;
        const drawY = this.y;

        ctx.save();
        ctx.translate(drawX, drawY);

        if (this.type === 'TRASH_CAN') {
            // Metallic Street Trash Can
            ctx.fillStyle = '#78909c';
            ctx.strokeStyle = '#37474f';
            ctx.lineWidth = 2;
            ctx.fillRect(-15, -46, 30, 46);
            ctx.strokeRect(-15, -46, 30, 46);
            // Ridges
            ctx.strokeStyle = '#455a64';
            ctx.beginPath();
            ctx.moveTo(-15, -34); ctx.lineTo(15, -34);
            ctx.moveTo(-15, -22); ctx.lineTo(15, -22);
            ctx.moveTo(-15, -10); ctx.lineTo(15, -10);
            ctx.stroke();
            // Lid
            ctx.fillStyle = '#90a4ae';
            ctx.fillRect(-18, -50, 36, 6);
        } else {
            // Gray Bureau Filing Cabinet
            ctx.fillStyle = '#546e7a';
            ctx.strokeStyle = '#263238';
            ctx.lineWidth = 2;
            ctx.fillRect(-22, -68, 44, 68);
            ctx.strokeRect(-22, -68, 44, 68);
            // Drawer lines & Handles
            for (let i = 0; i < 3; i++) {
                const dy = -60 + i * 20;
                ctx.strokeRect(-18, dy, 36, 16);
                ctx.fillStyle = '#cfd8dc';
                ctx.fillRect(-5, dy + 6, 10, 4); // Chrome handle
            }
        }

        ctx.restore();
    }
}

window.GameItem = GameItem;
window.BreakableProp = BreakableProp;
