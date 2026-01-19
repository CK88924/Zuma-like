import { Marble, MarbleState } from './Marble';
import { MainScene } from '../scenes/MainScene';

export class MarbleChain {
    scene: MainScene;
    marbles: Marble[] = [];
    marbleDiameter: number = 20; // 20px
    pathLength: number = 0;

    constructor(scene: MainScene) {
        this.scene = scene;
        if (this.scene.track && this.scene.track.path) {
            this.pathLength = this.scene.track.path.getLength();
        }
    }

    addMarble(color: string) {
        // Add new marble at the start (pathProgress = 0)
        // But usually in Zuma they spawn from a tunnel, pushing others forward
        // For simplicity, let's spawn one at start and ensure others are pushed
        const marble = new Marble(this.scene, -100, -100, color, MarbleState.ON_TRACK);
        marble.pathProgress = 0;
        this.marbles.push(marble);
    }

    update(time: number, delta: number) {
        // Move marbles
        this.marbles.forEach(m => {
            m.update(time, delta);
        });

        // Resolve overlaps (simplified chain physics)
        const minGap = this.marbleDiameter / this.pathLength;
        const spacingWithGap = minGap * 1.05; // slight buffer


        // Sorting guarantees logic works: Descending progress (Furthest first)
        this.sortMarbles();

        for (let i = 0; i < this.marbles.length - 1; i++) {
            const leader = this.marbles[i];
            const follower = this.marbles[i + 1];

            if (leader.pathProgress - follower.pathProgress < spacingWithGap) {
                // Follower is too close to leader? 
                follower.pathProgress = leader.pathProgress - spacingWithGap;
            }
        }
    }

    sortMarbles() {
        this.marbles.sort((a, b) => b.pathProgress - a.pathProgress);
    }

    checkCollision(projectile: Marble): { hit: boolean, marble?: Marble } {
        // Brute force collision check
        // Optimization: Check bounds first
        for (const marble of this.marbles) {
            const dist = Phaser.Math.Distance.Between(projectile.x, projectile.y, marble.x, marble.y);
            // "Forgiving" collision: if distance is less than diameter * 1.2 (slightly generous)
            if (dist < this.marbleDiameter * 1.2) {
                return { hit: true, marble };
            }
        }
        return { hit: false };
    }

    checkMatches(insertedMarble: Marble) {
        // Find index of inserted marble
        const index = this.marbles.indexOf(insertedMarble);
        if (index === -1) return;

        const targetColor = insertedMarble.colorValue;
        let startIndex = index;
        let endIndex = index;

        // Search backwards (higher index usually means closer to end of track? Or front of array?)
        // Our sort logic is: b.pathProgress - a.pathProgress
        // So index 0 is largest progress (front of chain / closest to skull)
        // Check "left" / lower indices
        for (let i = index - 1; i >= 0; i--) {
            if (this.marbles[i].colorValue === targetColor) {
                startIndex = i;
            } else {
                break;
            }
        }

        // Check "right" / higher indices
        for (let i = index + 1; i < this.marbles.length; i++) {
            if (this.marbles[i].colorValue === targetColor) {
                endIndex = i;
            } else {
                break;
            }
        }

        const count = endIndex - startIndex + 1;

        if (count >= 3) {
            console.log(`Match detected! Eliminating ${count} marbles.`);
            const removed = this.marbles.splice(startIndex, count);
            removed.forEach(m => m.destroy());

            // Add Score
            this.scene.addScore(count * 10);

            // TODO: Handle chain closing (combo check)
        }
    }
}

