/**
 * RICKS BIZARRE BEAT 'EM UP - UI Manager & Arcade Cabinet Interface
 * HUD, FICO Meter, Cutscene Overlays, Boss Bars, Dialogue & Victory Screens
 */

class UIManager {
    constructor(engine) {
        this.engine = engine;

        // UI elements
        this.hudScore = document.getElementById('hud-score');
        this.hudHp = document.getElementById('hud-hp-bar');
        this.hudFicoValue = document.getElementById('hud-fico-val');
        this.hudFicoTier = document.getElementById('hud-fico-tier');
        this.hudFicoBar = document.getElementById('hud-fico-bar');
        this.hudLives = document.getElementById('hud-lives');
        this.hudBossContainer = document.getElementById('boss-hud');
        this.hudBossName = document.getElementById('boss-name');
        this.hudBossHp = document.getElementById('boss-hp-bar');

        // Modal / Overlay elements
        this.dialogueModal = document.getElementById('dialogue-modal');
        this.dialogueImg = document.getElementById('dialogue-img');
        this.dialogueSpeaker = document.getElementById('dialogue-speaker');
        this.dialogueText = document.getElementById('dialogue-text');
        this.dialogueNextBtn = document.getElementById('dialogue-next');

        this.titleScreen = document.getElementById('title-screen');
        this.startBtn = document.getElementById('start-btn');
        this.audioToggleBtn = document.getElementById('audio-toggle');

        this.gameOverScreen = document.getElementById('gameover-screen');
        this.retryBtn = document.getElementById('retry-btn');

        this.victoryScreen = document.getElementById('victory-screen');
        this.restartBtn = document.getElementById('restart-btn');

        this.activeDialogue = null;
        this.dialogueIdx = 0;
        this.dialogueCallback = null;

        this.setupListeners();
    }

    setupListeners() {
        // Start Game
        if (this.startBtn) {
            this.startBtn.addEventListener('click', () => {
                if (window.soundManager) window.soundManager.init();
                this.titleScreen.style.display = 'none';
                this.showIntroCutscene();
            });
        }

        // Retry / Restart
        if (this.retryBtn) {
            this.retryBtn.addEventListener('click', () => {
                this.gameOverScreen.style.display = 'none';
                if (window.stageManager) {
                    window.stageManager.startStage(this.engine.stageIndex);
                }
            });
        }

        if (this.restartBtn) {
            this.restartBtn.addEventListener('click', () => {
                this.victoryScreen.style.display = 'none';
                if (window.stageManager) {
                    window.stageManager.startStage(0);
                }
            });
        }

        // Dialogue next
        if (this.dialogueNextBtn) {
            this.dialogueNextBtn.addEventListener('click', () => {
                this.advanceDialogue();
            });
        }

        window.addEventListener('keydown', (e) => {
            if ((e.code === 'KeyZ' || e.code === 'Enter' || e.code === 'Space') && this.dialogueModal.style.display === 'flex') {
                this.advanceDialogue();
            }
        });

        // Audio toggle
        if (this.audioToggleBtn) {
            this.audioToggleBtn.addEventListener('click', () => {
                if (window.soundManager) {
                    const isMuted = window.soundManager.toggleMute();
                    this.audioToggleBtn.innerText = isMuted ? '🔇 SOUND OFF' : '🔊 SOUND ON';
                }
            });
        }
    }

    showIntroCutscene() {
        this.showStoryDialogue(
            'assets/cutscenes/intro_ep1.jpg',
            'PROLOGUE: THE BIZARRE WEST COAST AWAKENING',
            [
                {
                    speaker: 'Rick Jefferson',
                    text: 'In the heart of Los Angeles, the Big Three Credit Bureaus have corrupted the system with automated e-OSCAR algorithms...'
                },
                {
                    speaker: 'Rick Jefferson',
                    text: 'Zombie collectors roam Crenshaw and Slauson, slapping unlawful 30-day late marks on hardworking citizens.'
                },
                {
                    speaker: 'Rick Jefferson',
                    text: 'Armed with the Federal Credit Reporting Act (15 U.S.C. § 1681) and my Stand, 「THE EMANCIPATOR」, I am taking back our 850 Prime Scores!'
                }
            ],
            () => {
                if (window.stageManager) {
                    window.stageManager.startStage(0);
                }
            }
        );
    }

    showStoryDialogue(imgSrc, title, dialogues, onComplete) {
        this.activeDialogue = dialogues;
        this.dialogueIdx = 0;
        this.dialogueCallback = onComplete;

        this.dialogueImg.src = imgSrc;
        this.dialogueModal.style.display = 'flex';
        this.renderDialogueStep();
    }

    renderDialogueStep() {
        if (!this.activeDialogue || this.dialogueIdx >= this.activeDialogue.length) {
            this.dialogueModal.style.display = 'none';
            if (this.dialogueCallback) {
                const cb = this.dialogueCallback;
                this.dialogueCallback = null;
                cb();
            }
            return;
        }

        const step = this.activeDialogue[this.dialogueIdx];
        this.dialogueSpeaker.innerText = step.speaker;
        this.dialogueText.innerText = step.text;
    }

    advanceDialogue() {
        this.dialogueIdx++;
        this.renderDialogueStep();
    }

    showBossIntro(bossName, dialogues) {
        this.showStoryDialogue(
            'assets/cutscenes/boss_eoscar.jpg',
            `BOSS ENCOUNTER: ${bossName}`,
            dialogues,
            () => {
                this.engine.state = 'PLAYING';
            }
        );
    }

    showStageClear(stageNumber, onNext) {
        this.showStoryDialogue(
            'assets/cutscenes/victory_850.jpg',
            `STAGE ${stageNumber} DISPUTE RESOLUTION: SUCCESSFUL!`,
            [
                {
                    speaker: 'Rick Jefferson',
                    text: 'Bureau verification failed under FCRA § 1681i! All fraudulent accounts on this block have been purged!'
                },
                {
                    speaker: 'Rick Jefferson',
                    text: 'Stay ready. The next agency bureau terminal is right ahead!'
                }
            ],
            onNext
        );
    }

    showGameVictory() {
        if (window.soundManager) window.soundManager.playMusic('VICTORY');
        this.victoryScreen.style.display = 'flex';
        const finalScoreEl = document.getElementById('victory-score');
        if (finalScoreEl && this.engine.player) {
            finalScoreEl.innerText = `${this.engine.player.score} PTS | FICO: 850 (PRIME EXCELLENT)`;
        }
    }

    triggerGameOver() {
        this.engine.state = 'GAMEOVER';
        if (window.soundManager) window.soundManager.stopMusic();
        this.gameOverScreen.style.display = 'flex';
    }

    updateHUD() {
        const player = this.engine.player;
        if (!player) return;

        // Score
        if (this.hudScore) {
            this.hudScore.innerText = String(player.score).padStart(6, '0');
        }

        // HP Bar
        if (this.hudHp) {
            const hpPct = Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100));
            this.hudHp.style.width = `${hpPct}%`;
            if (hpPct < 25) {
                this.hudHp.style.backgroundColor = '#ff1744';
            } else if (hpPct < 55) {
                this.hudHp.style.backgroundColor = '#ff9100';
            } else {
                this.hudHp.style.backgroundColor = '#00e676';
            }
        }

        // FICO Score Gauge
        if (this.hudFicoValue) {
            this.hudFicoValue.innerText = Math.round(player.fico);
        }
        if (this.hudFicoTier) {
            let tier = 'POOR';
            let color = '#d32f2f';
            if (player.fico >= 800) { tier = 'EXCEPTIONAL PRIME ★'; color = '#00e5ff'; }
            else if (player.fico >= 740) { tier = 'VERY GOOD'; color = '#00e676'; }
            else if (player.fico >= 670) { tier = 'GOOD'; color = '#76ff03'; }
            else if (player.fico >= 580) { tier = 'FAIR'; color = '#ffeb3b'; }
            this.hudFicoTier.innerText = tier;
            this.hudFicoTier.style.color = color;
        }
        if (this.hudFicoBar) {
            const ficoPct = ((player.fico - 300) / 550) * 100;
            this.hudFicoBar.style.width = `${Math.max(5, Math.min(100, ficoPct))}%`;
        }

        // Lives
        if (this.hudLives) {
            this.hudLives.innerText = '★'.repeat(Math.max(0, player.lives));
        }

        // Active Boss HUD
        const activeBoss = this.engine.enemies.find(e => e.isBoss && !e.isDead);
        if (activeBoss) {
            if (this.hudBossContainer) this.hudBossContainer.style.display = 'block';
            if (this.hudBossName) this.hudBossName.innerText = activeBoss.name;
            if (this.hudBossHp) {
                const bPct = Math.max(0, Math.min(100, (activeBoss.hp / activeBoss.maxHp) * 100));
                this.hudBossHp.style.width = `${bPct}%`;
            }
        } else {
            if (this.hudBossContainer) this.hudBossContainer.style.display = 'none';
        }
    }
}

window.UIManager = UIManager;
