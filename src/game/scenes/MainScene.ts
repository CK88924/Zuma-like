import { Scene } from 'phaser';
import { Marble, MarbleState } from '../objects/Marble';
import { Track } from '../objects/Track';
import { Shooter } from '../objects/Shooter';
import { MarbleChain } from '../objects/MarbleChain';

export class MainScene extends Scene {
    track: Track | null = null;
    shooter: Shooter | null = null;
    marbleChain: MarbleChain | null = null;
    projectiles: Marble[] = [];

    // Game State
    score: number = 0;
    isGameOver: boolean = false;
    scoreText: Phaser.GameObjects.Text | null = null;
    gameOverText: Phaser.GameObjects.Text | null = null;

    constructor() {
        super({ key: 'MainScene' });
    }

    preload() {
        // Create a simple circle texture for the marble
        const graphics = this.make.graphics({ x: 0, y: 0 });
        graphics.fillStyle(0xffffff);
        graphics.fillCircle(10, 10, 10);
        graphics.generateTexture('marble', 20, 20);
        graphics.destroy();
    }

    create() {
        console.log('MainScene Created');

        // Initialize Track
        this.track = new Track(this);

        // Initialize Shooter
        this.shooter = new Shooter(this, 400, 300);

        // Initialize Chain
        this.marbleChain = new MarbleChain(this);

        const colors = ['#ff0000', '#0000ff', '#00ff00', '#ffff00'];
        const initialMarblesCount = 20;
        const history: string[] = [];

        // Spawn some initial marbles
        for (let i = 0; i < initialMarblesCount; i++) {
            // Delay spawning slightly or just let the chain update handle sorting
            // For test, we spawn them
            let randomColor = colors[Math.floor(Math.random() * colors.length)];

            // Prevent 3 in a row
            if (i >= 2) {
                while (randomColor === history[i - 1] && randomColor === history[i - 2]) {
                    randomColor = colors[Math.floor(Math.random() * colors.length)];
                }
            }

            history.push(randomColor);
            this.marbleChain.addMarble(randomColor);
            // Manually spread them for start to avoid instant overlap glitch
            this.marbleChain.marbles[i].pathProgress = 0.5 - (i * 0.03);
        }

        // UI Setup
        this.scoreText = this.add.text(10, 10, 'Score: 0', { fontSize: '24px', color: '#ffffff' });
        this.gameOverText = this.add.text(400, 300, 'GAME OVER', { fontSize: '48px', color: '#ff0000' })
            .setOrigin(0.5)
            .setVisible(false);

        // Next Marble UI (Bottom Right)
        this.add.text(700, 520, 'Next:', { fontSize: '20px', color: '#fff' });
        this.nextMarbleIndicator = this.add.sprite(750, 550, 'marble');
        this.nextMarbleIndicator.setScale(1.2);

        // Initialize with shooter's next color
        if (this.shooter) {
            this.updateNextMarbleUI(this.shooter.nextColor);
        }
    }

    nextMarbleIndicator: Phaser.GameObjects.Sprite | null = null;

    updateNextMarbleUI(color: string) {
        if (this.nextMarbleIndicator) {
            this.nextMarbleIndicator.setTint(parseInt(color.replace('#', '0x')));
        }
    }

    addProjectile(marble: Marble) {
        if (this.isGameOver) return;
        this.projectiles.push(marble);
    }

    handleTrackEnd() {
        if (this.isGameOver) return;
        this.isGameOver = true;

        if (this.gameOverText) {
            this.gameOverText.setVisible(true);
        }
        console.log("Game Over!");
    }

    addScore(points: number) {
        this.score += points;
        if (this.scoreText) {
            this.scoreText.setText(`Score: ${this.score}`);
        }
    }

    update(time: number, delta: number) {
        if (this.isGameOver) return;

        if (this.shooter) {
            this.shooter.update();
        }

        if (this.marbleChain) {
            this.marbleChain.update(time, delta);
        }

        // Update Projectiles and Check Collisions
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const p = this.projectiles[i];
            p.update(time, delta);

            if (!p.active) {
                this.projectiles.splice(i, 1);
                continue;
            }

            if (this.marbleChain) {
                const collision = this.marbleChain.checkCollision(p);
                if (collision.hit && collision.marble) {
                    // Collision detected!
                    // 1. Determine insertion spot (before or after collision marble)
                    // For now, simple: Just convert to track marble and add to chain
                    // Todo: Calculation exact angle to decide insert index

                    console.log("Collision!");
                    p.state = MarbleState.ON_TRACK;
                    p.velocity.reset();

                    // Better insertion logic: determine if we hit the "front" or "back" of the target
                    // Check slightly ahead and slightly behind the target on the path
                    const gap = 0.02; // Approx 1 marble width in progress units (tune based on path length)
                    const targetProgress = collision.marble.pathProgress;

                    // Positions if we were to place front or back
                    const pointFront = this.track!.path.getPoint(Math.min(1, targetProgress + 0.001));
                    const pointBack = this.track!.path.getPoint(Math.max(0, targetProgress - 0.001));

                    // Distances from projectile to these theoretical points
                    const distFront = Phaser.Math.Distance.Between(p.x, p.y, pointFront.x, pointFront.y);
                    const distBack = Phaser.Math.Distance.Between(p.x, p.y, pointBack.x, pointBack.y);

                    // Insert on the closer side
                    let insertProgress = targetProgress;
                    if (distFront < distBack) {
                        insertProgress = targetProgress + gap;
                    } else {
                        insertProgress = targetProgress - gap;
                    }

                    p.pathProgress = insertProgress;

                    this.marbleChain.marbles.push(p);
                    this.marbleChain.sortMarbles();
                    this.marbleChain.checkMatches(p);

                    this.projectiles.splice(i, 1);
                }
            }
        }
    }
}
