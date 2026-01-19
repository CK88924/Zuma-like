
import { MainScene } from '../scenes/MainScene';

export enum MarbleState {
    ON_TRACK,
    PROJECTILE
}

export class Marble extends Phaser.GameObjects.Sprite {
    sceneRef: MainScene;
    state: MarbleState;
    pathProgress: number = 0; // 0 to 1
    speed: number = 0.0005; // Speed of movement along the path

    // Projectile properties
    velocity: Phaser.Math.Vector2 = new Phaser.Math.Vector2(0, 0);
    colorValue: string;

    constructor(scene: MainScene, x: number, y: number, color: string, state: MarbleState = MarbleState.ON_TRACK) {
        super(scene, x, y, 'marble');
        this.sceneRef = scene;
        this.state = state;
        this.colorValue = color;

        this.setTint(parseInt(color.replace('#', '0x')));

        // If on track, snap to start
        if (this.state === MarbleState.ON_TRACK && this.sceneRef.track && this.sceneRef.track.path) {
            const startPoint = this.sceneRef.track.path.getStartPoint();
            this.setPosition(startPoint.x, startPoint.y);
        }

        scene.add.existing(this);
    }

    fire(angle: number, speed: number) {
        this.state = MarbleState.PROJECTILE;
        // Angle is in radians. Phaser 0 is right, but our art might assume up.
        // Assuming standard Phaser physics: 0 = Right, PI/2 = Down.
        // The shooter angle was set with + PI/2, so we might need to adjust back or directly use the vector.
        // Let's rely on Vector math from the angle.
        this.velocity.setToPolar(angle, speed);
    }

    update(_time: number, delta: number) {
        if (this.state === MarbleState.ON_TRACK) {
            if (!this.sceneRef.track || !this.sceneRef.track.path) return;

            this.pathProgress += this.speed; // Adjust for delta time if needed: (this.speed * delta / 16)

            if (this.pathProgress >= 1) {
                this.pathProgress = 1;
                // End of track logic
                this.sceneRef.handleTrackEnd();
                return;
            }

            if (this.pathProgress < 0) {
                // Marble is "in the tunnel"
                this.setVisible(false);
                return;
            }
            this.setVisible(true);

            const point = this.sceneRef.track.path.getPoint(this.pathProgress);
            this.setPosition(point.x, point.y);
        } else if (this.state === MarbleState.PROJECTILE) {
            this.x += this.velocity.x * delta;
            this.y += this.velocity.y * delta;

            // Destroy if out of bounds
            if (this.x < -50 || this.x > 850 || this.y < -50 || this.y > 650) {
                this.destroy();
            }
        }
    }
}
