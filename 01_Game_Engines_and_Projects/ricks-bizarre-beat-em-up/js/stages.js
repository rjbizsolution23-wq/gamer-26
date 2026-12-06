/**
 * RICKS BIZARRE BEAT 'EM UP - Stage Manager & Scenery Renderer
 * Parallax Backgrounds, Waves, Camera Locking & Cutscene Triggers
 */

class StageManager {
    constructor(engine) {
        this.engine = engine;
        this.stageIndex = 0;
        this.stages = [
            {
                name: "Stage 1: Crenshaw & Slauson Avenue",
                subtitle: "West Coast Sunset - Ground Zero for Debt Audits",
                cutsceneImg: "assets/cutscenes/stage1_scene.jpg",
                dialogue: [
                    { speaker: "Rick Jefferson", text: "They thought they could drop fraudulent derogatory marks on Crenshaw and get away with it..." },
                    { speaker: "Rick Jefferson", text: "Time to serve these collectors some certified Metro 2® justice!" }
                ],
                totalLength: 2200,
                waves: [
                    {
                        triggerX: 200,
                        lockX: 450,
                        enemies: [
                            { type: 'ZombieCollector', x: 550, y: 380 },
                            { type: 'ZombieCollector', x: 620, y: 440 },
                            { type: 'LatePaymentImp', x: 700, y: 350 }
                        ],
                        props: [
                            { type: 'TRASH_CAN', x: 420, y: 360 }
                        ]
                    },
                    {
                        triggerX: 800,
                        lockX: 1050,
                        enemies: [
                            { type: 'ZombieCollector', x: 1100, y: 360 },
                            { type: 'ZombieCollector', x: 1180, y: 460 },
                            { type: 'LatePaymentImp', x: 1240, y: 400 },
                            { type: 'BureauGuard', x: 1300, y: 430 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 980, y: 350 },
                            { type: 'TRASH_CAN', x: 1220, y: 480 }
                        ]
                    },
                    {
                        triggerX: 1450,
                        lockX: 1700,
                        isBoss: true,
                        bossName: "The Frivolous Stall Master",
                        cutsceneImg: "assets/cutscenes/boss_eoscar.jpg",
                        dialogue: [
                            { speaker: "Frivolous Stall Master", text: "You can't dispute this, Rick! Your letters are frivolous! We stall for 30 more days!" },
                            { speaker: "Rick Jefferson", text: "15 U.S.C. § 1681i says you have 30 days or delete. Time's up, partner!" }
                        ],
                        enemies: [
                            { type: 'BossFrivolous', x: 1850, y: 420 },
                            { type: 'ZombieCollector', x: 1780, y: 360 },
                            { type: 'LatePaymentImp', x: 1920, y: 460 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 1650, y: 360 }
                        ]
                    }
                ]
            },
            {
                name: "Stage 2: Collection Agency Floor 13",
                subtitle: "The Robo-Call War Room & e-OSCAR Terminal",
                cutsceneImg: "assets/cutscenes/stage2_scene.jpg",
                dialogue: [
                    { speaker: "Rick Jefferson", text: "Floor 13... where automated robo-dialers harass honest folks day and night." },
                    { speaker: "Rick Jefferson", text: "Let's pull the plug on this whole predatory operation." }
                ],
                totalLength: 2000,
                waves: [
                    {
                        triggerX: 200,
                        lockX: 450,
                        enemies: [
                            { type: 'BureauGuard', x: 580, y: 370 },
                            { type: 'ZombieCollector', x: 640, y: 450 },
                            { type: 'LatePaymentImp', x: 710, y: 410 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 420, y: 350 }
                        ]
                    },
                    {
                        triggerX: 750,
                        lockX: 1000,
                        enemies: [
                            { type: 'BureauGuard', x: 1050, y: 360 },
                            { type: 'BureauGuard', x: 1120, y: 460 },
                            { type: 'LatePaymentImp', x: 1200, y: 390 },
                            { type: 'ZombieCollector', x: 1260, y: 430 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 950, y: 360 },
                            { type: 'FILING_CABINET', x: 1160, y: 470 }
                        ]
                    },
                    {
                        triggerX: 1300,
                        lockX: 1550,
                        isBoss: true,
                        bossName: "e-OSCAR AI Mainframe",
                        cutsceneImg: "assets/cutscenes/boss_eoscar.jpg",
                        dialogue: [
                            { speaker: "e-OSCAR AI", text: "BEEP BOOP. DISPUTE SCAN VERIFIED: 100% AUTOMATED REJECTION. CODE 110." },
                            { speaker: "Rick Jefferson", text: "You can't replace human investigation with a robotic rubber stamp! Briefcase slam coming up!" }
                        ],
                        enemies: [
                            { type: 'BossEOSCAR', x: 1720, y: 410 },
                            { type: 'BureauGuard', x: 1640, y: 360 },
                            { type: 'BureauGuard', x: 1800, y: 450 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 1520, y: 350 }
                        ]
                    }
                ]
            },
            {
                name: "Stage 3: The Big Three Bureau Citadel",
                subtitle: "The Vault of Equifax, Experian & TransUnion",
                cutsceneImg: "assets/cutscenes/stage3_scene.jpg",
                dialogue: [
                    { speaker: "Rick Jefferson", text: "The Bureau Citadel. Where 850 credit scores are locked behind iron doors." },
                    { speaker: "Rick Jefferson", text: "Tonight, the Stand awakens. We liberate the prime scores for everyone!" }
                ],
                totalLength: 2200,
                waves: [
                    {
                        triggerX: 200,
                        lockX: 450,
                        enemies: [
                            { type: 'BureauGuard', x: 560, y: 360 },
                            { type: 'BureauGuard', x: 620, y: 450 },
                            { type: 'LatePaymentImp', x: 700, y: 400 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 420, y: 350 }
                        ]
                    },
                    {
                        triggerX: 750,
                        lockX: 1000,
                        enemies: [
                            { type: 'BureauGuard', x: 1060, y: 360 },
                            { type: 'BureauGuard', x: 1140, y: 460 },
                            { type: 'LatePaymentImp', x: 1220, y: 370 },
                            { type: 'LatePaymentImp', x: 1280, y: 440 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 940, y: 360 }
                        ]
                    },
                    {
                        triggerX: 1350,
                        lockX: 1600,
                        isBoss: true,
                        bossName: "The Equi-Titan Overlord",
                        cutsceneImg: "assets/cutscenes/boss_equititan.jpg",
                        dialogue: [
                            { speaker: "Equi-Titan", text: "MORTAL! WE HOLD MONOPOLY OVER ALL COMMERCE! YOUR CREDIT LIVES AND DIES BY OUR FORMULAS!" },
                            { speaker: "Rick Jefferson", text: "There's one formula you forgot, Titan: FCRA 15 U.S.C. § 1681! EMANCIPATOR: 850 PRIME, AWAKEN!" }
                        ],
                        enemies: [
                            { type: 'BossEquiTitan', x: 1800, y: 420 },
                            { type: 'BureauGuard', x: 1680, y: 360 },
                            { type: 'LatePaymentImp', x: 1900, y: 450 }
                        ],
                        props: [
                            { type: 'FILING_CABINET', x: 1560, y: 360 }
                        ]
                    }
                ]
            }
        ];

        this.currentWaveIndex = -1;
        this.waveTriggered = false;
    }

    startStage(index) {
        this.stageIndex = index;
        const stageData = this.stages[index];
        this.engine.arenaMaxX = stageData.totalLength;
        this.engine.cameraX = 0;
        this.engine.cameraLocked = false;
        this.engine.lockRightBoundary = 960;
        this.currentWaveIndex = -1;
        this.waveTriggered = false;

        // Reset entities
        this.engine.enemies = [];
        this.engine.projectiles = [];
        this.engine.breakables = [];
        this.engine.items = [];

        // Player spawn
        if (!this.engine.player) {
            this.engine.player = new Player(this.engine, 80, 420);
        } else {
            this.engine.player.x = 80;
            this.engine.player.y = 420;
            this.engine.player.z = 0;
            this.engine.player.vz = 0;
            this.engine.player.state = 'IDLE';
            this.engine.player.hp = this.engine.player.maxHp;
        }

        // Show stage story dialogue intro
        if (window.uiManager) {
            window.uiManager.showStoryDialogue(stageData.cutsceneImg, stageData.name, stageData.dialogue, () => {
                this.engine.state = 'PLAYING';
                if (window.soundManager) window.soundManager.playMusic('STAGE');
            });
        }
    }

    checkWaveTriggers() {
        const stageData = this.stages[this.stageIndex];
        if (!stageData) return;

        const nextWaveIdx = this.currentWaveIndex + 1;
        if (nextWaveIdx < stageData.waves.length) {
            const wave = stageData.waves[nextWaveIdx];
            if (this.engine.player.x >= wave.triggerX) {
                // Trigger wave!
                this.currentWaveIndex = nextWaveIdx;
                this.engine.cameraLocked = true;
                this.engine.lockRightBoundary = wave.lockX + 960;
                this.engine.showGoPrompt = false;

                // Spawn enemies
                for (const ed of wave.enemies) {
                    let EnemyClass = window[ed.type];
                    if (EnemyClass) {
                        this.engine.enemies.push(new EnemyClass(this.engine, ed.x, ed.y));
                    }
                }
                this.engine.waveEnemiesRemaining = wave.enemies.length;

                // Spawn props
                if (wave.props) {
                    for (const pd of wave.props) {
                        this.engine.breakables.push(new BreakableProp(this.engine, pd.x, pd.y, pd.type));
                    }
                }

                // If Boss wave, play boss intro
                if (wave.isBoss) {
                    if (window.soundManager) window.soundManager.playMusic('BOSS');
                    this.engine.shake(8, 25);
                    this.engine.addParticle(this.engine.player.x + 200, 200, `WARNING: ${wave.bossName}!`, '#ff1744', 24);
                    if (window.uiManager) {
                        window.uiManager.showBossIntro(wave.bossName, wave.dialogue);
                    }
                }
            }
        } else if (this.engine.enemies.length === 0 && this.engine.waveEnemiesRemaining <= 0) {
            // Stage completely finished!
            if (this.engine.player.x >= stageData.totalLength - 150) {
                this.onStageComplete();
            }
        }
    }

    onBossDefeated() {
        this.engine.shake(15, 50);
        if (window.soundManager) window.soundManager.playExplosion();
        this.engine.addParticle(this.engine.player.x + 100, 240, 'BOSS DISPUTED & ERASED!', '#ffd700', 28);
    }

    onStageComplete() {
        this.engine.state = 'VICTORY';
        if (this.stageIndex < this.stages.length - 1) {
            // Proceed to next stage
            if (window.uiManager) {
                window.uiManager.showStageClear(this.stageIndex + 1, () => {
                    this.startStage(this.stageIndex + 1);
                });
            }
        } else {
            // Full Game Victory!
            if (window.uiManager) {
                window.uiManager.showGameVictory();
            }
        }
    }

    drawBackground(ctx, cameraX) {
        switch (this.stageIndex) {
            case 0:
                this.drawStage1Background(ctx, cameraX);
                break;
            case 1:
                this.drawStage2Background(ctx, cameraX);
                break;
            case 2:
                this.drawStage3Background(ctx, cameraX);
                break;
        }
    }

    drawStage1Background(ctx, cameraX) {
        // Sunset Gradient Sky (West Coast Golden Hour)
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
        skyGrad.addColorStop(0, '#311b92'); // Deep purple twilight
        skyGrad.addColorStop(0.45, '#d81b60'); // Hot magenta
        skyGrad.addColorStop(0.75, '#ff8f00'); // Sunset amber
        skyGrad.addColorStop(1, '#ffeb3b'); // Horizon gold
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 960, 320);

        // Distant Palms & Skyline (Parallax layer 0.2x)
        const p1 = (cameraX * 0.2) % 960;
        ctx.fillStyle = 'rgba(40, 10, 60, 0.5)';
        for (let x = -200 - p1; x < 1200; x += 180) {
            // Distant palm silhouettes
            ctx.fillRect(x + 20, 160, 5, 80);
            ctx.beginPath();
            ctx.arc(x + 22, 160, 24, 0, Math.PI * 2);
            ctx.fill();
        }

        // Buildings & Billboards (Parallax layer 0.5x)
        const p2 = (cameraX * 0.5) % 960;
        ctx.fillStyle = '#261230';
        for (let x = -200 - p2; x < 1200; x += 260) {
            ctx.fillRect(x, 150, 200, 170);
            // Billboards
            ctx.fillStyle = '#ff6f00';
            ctx.fillRect(x + 30, 90, 140, 50);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText('FIX CREDIT FAST', x + 40, 115);
            ctx.fillText('1-800-DISPUTE', x + 45, 130);
            ctx.fillStyle = '#261230';
        }

        // Street Ground (Asphalt & Sidewalk)
        // Sidewalk curb
        ctx.fillStyle = '#757575';
        ctx.fillRect(0, 310, 960, 20);
        ctx.fillStyle = '#424242';
        ctx.fillRect(0, 320, 960, 10);

        // Asphalt Road
        const roadGrad = ctx.createLinearGradient(0, 330, 0, 540);
        roadGrad.addColorStop(0, '#212121');
        roadGrad.addColorStop(1, '#151515');
        ctx.fillStyle = roadGrad;
        ctx.fillRect(0, 330, 960, 210);

        // Road Yellow Dash Lines (Parallax layer 1.0x)
        const pRoad = (cameraX * 1.0) % 120;
        ctx.fillStyle = '#ffeb3b';
        for (let x = -100 - pRoad; x < 1060; x += 120) {
            ctx.fillRect(x, 430, 60, 8);
        }
    }

    drawStage2Background(ctx, cameraX) {
        // Boiler Room Office Walls
        ctx.fillStyle = '#1c2833';
        ctx.fillRect(0, 0, 960, 320);

        // Fluorescent Tube Lights on ceiling
        for (let x = 60; x < 960; x += 220) {
            ctx.fillStyle = '#e0f7fa';
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 15;
            ctx.fillRect(x, 10, 120, 8);
            ctx.shadowBlur = 0;
        }

        // Server Racks & Cubicles (Parallax layer 0.4x)
        const p2 = (cameraX * 0.4) % 960;
        for (let x = -150 - p2; x < 1100; x += 180) {
            // Server rack
            ctx.fillStyle = '#0b1016';
            ctx.fillRect(x, 90, 110, 230);
            // Blinking LEDs
            for (let ly = 110; ly < 280; ly += 24) {
                ctx.fillStyle = Math.random() < 0.5 ? '#00e676' : '#ff1744';
                ctx.fillRect(x + 15, ly, 6, 6);
                ctx.fillStyle = '#00e5ff';
                ctx.fillRect(x + 40, ly, 50, 4);
            }
        }

        // Office Carpet Floor
        ctx.fillStyle = '#37474f';
        ctx.fillRect(0, 310, 960, 230);

        // Grid lines on carpet
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        for (let y = 330; y < 540; y += 25) {
            ctx.beginPath();
            ctx.moveTo(0, y); ctx.lineTo(960, y);
            ctx.stroke();
        }
    }

    drawStage3Background(ctx, cameraX) {
        // Citadel Sky: Stormy Dark Violet with Lightning
        ctx.fillStyle = '#120024';
        ctx.fillRect(0, 0, 960, 320);

        // Massive Greek Marble Pillars (Parallax layer 0.3x)
        const pPillars = (cameraX * 0.3) % 960;
        for (let x = -200 - pPillars; x < 1200; x += 240) {
            // Pillar
            ctx.fillStyle = '#e0e0e0';
            ctx.fillRect(x, 40, 60, 280);
            // Capital & Base
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(x - 8, 30, 76, 16);
            ctx.fillRect(x - 8, 304, 76, 16);
        }

        // Bureau Vault Door in Background Center
        ctx.fillStyle = '#3e2723';
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 4;
        ctx.strokeRect(380 - cameraX * 0.1, 70, 200, 240);

        // Polished Obsidian Marble Floor with Reflections
        const floorGrad = ctx.createLinearGradient(0, 320, 0, 540);
        floorGrad.addColorStop(0, '#263238');
        floorGrad.addColorStop(1, '#0a0f14');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, 320, 960, 220);

        // Golden Floor Emblem (850 Scale)
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(480 - cameraX * 0.6, 440, 140, 45, 0, 0, Math.PI * 2);
        ctx.stroke();
    }

    drawForeground(ctx, cameraX) {
        // Stage 1 Streetlights / Neon Poles
        if (this.stageIndex === 0) {
            const pLight = (cameraX * 1.05) % 800;
            for (let x = -200 - pLight; x < 1100; x += 750) {
                // Streetlight pole on lower foreground
                ctx.fillStyle = '#111';
                ctx.fillRect(x, 260, 10, 260);
                // Lamp head
                ctx.fillStyle = '#ffd700';
                ctx.shadowColor = '#ffd700';
                ctx.shadowBlur = 20;
                ctx.beginPath();
                ctx.arc(x + 5, 255, 14, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }
    }
}

window.StageManager = StageManager;
