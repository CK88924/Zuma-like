import { Scene, Curves } from 'phaser';

export class Track {
    scene: Scene;
    path: Curves.Path;
    graphics: Phaser.GameObjects.Graphics;

    constructor(scene: Scene) {
        this.scene = scene;
        this.path = new Curves.Path(50, 50);

        // Define the spiral path
        const points = [
            new Phaser.Math.Vector2(50, 50),
            new Phaser.Math.Vector2(150, 150),
            new Phaser.Math.Vector2(500, 100),
            new Phaser.Math.Vector2(600, 400),
            new Phaser.Math.Vector2(200, 500),
            new Phaser.Math.Vector2(100, 300)
        ];

        this.path.add(new Curves.Spline(points));

        this.graphics = this.scene.add.graphics();
        this.draw();
    }

    draw() {
        this.graphics.clear();
        this.graphics.lineStyle(20, 0x666666, 1);
        this.path.draw(this.graphics);

        // Draw endpoint for visual clarity
        const endPoint = this.path.getEndPoint();
        this.graphics.fillStyle(0xff0000);
        this.graphics.fillCircle(endPoint.x, endPoint.y, 15);
    }
}
