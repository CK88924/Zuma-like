
import { Marble, MarbleState } from './Marble';
import { MainScene } from '../scenes/MainScene';

export class Shooter extends Phaser.GameObjects.Container {
    bodySprite: Phaser.GameObjects.Sprite;
    projectileAppereance: Phaser.GameObjects.Sprite; // Visual for current marble
    sceneRef: MainScene;

    currentColor: string;
    nextColor: string;
    availableColors: string[] = ['#ff0000', '#0000ff', '#00ff00', '#ffff00']; // R, B, G, Y

    constructor(scene: MainScene, x: number, y: number) {
        super(scene, x, y);
        this.sceneRef = scene;

        // Initialize colors
        this.currentColor = this.getRandomColor();
        this.nextColor = this.getRandomColor();

        // Create shooter texture if not exists
        if (!scene.textures.exists('shooter')) {
            const graphics = scene.make.graphics({ x: 0, y: 0 });

            // Draw circle body
            graphics.fillStyle(0x666666);
            graphics.fillCircle(0, 0, 20);

            // Draw aiming arrow (long pointer)
            graphics.fillStyle(0x00ff00);
            graphics.beginPath();
            graphics.moveTo(-10, 0);
            graphics.lineTo(10, 0);
            graphics.lineTo(0, -35); // Long point upwards (Phaser -90 deg is up visually if rotation 0 is right? Wait. 
            // In update() we add PI/2. So UP (-y) is the "front".
            graphics.closePath();
            graphics.fillPath();

            graphics.generateTexture('shooter', 60, 80); // Bigger texture to fit arrow
            graphics.destroy();
        }

        this.bodySprite = scene.add.sprite(0, 0, 'shooter');
        this.add(this.bodySprite);

        // Visual for Current Projectile (loaded in mouth)
        this.projectileAppereance = scene.add.sprite(0, 0, 'marble');
        this.projectileAppereance.setScale(0.8);
        this.projectileAppereance.setTint(parseInt(this.currentColor.replace('#', '0x')));
        this.add(this.projectileAppereance);

        scene.add.existing(this);

        // Input listener
        scene.input.on('pointerdown', () => {
            // Basic strict debounce or just fire
            this.fire();
        });
    }

    getRandomColor(): string {
        return this.availableColors[Math.floor(Math.random() * this.availableColors.length)];
    }

    update() {
        // Rotate towards the active pointer (mouse)
        const activePointer = this.scene.input.activePointer;
        const angle = Phaser.Math.Angle.Between(
            this.x, this.y,
            activePointer.worldX, activePointer.worldY
        );

        // Phaser Angle is in radians, rotation property is also in radians
        // We add Math.PI/2 because our sprite points UP by default
        this.setRotation(angle + Math.PI / 2);
    }

    fire() {
        // Calculate spawn position (tip of the shooter)
        const angle = this.rotation - Math.PI / 2; // Undo the visual offset to get actual direction
        const speed = 0.8; // Increased from 0.5 for snappier feel

        const marble = new Marble(
            this.sceneRef,
            this.x,
            this.y,
            this.currentColor, // Use current color
            MarbleState.PROJECTILE
        );

        marble.fire(angle, speed);

        // Register projectile with main scene
        this.sceneRef.addProjectile(marble);

        // Cycle colors
        this.currentColor = this.nextColor;
        this.nextColor = this.getRandomColor();

        // Update visuals
        this.projectileAppereance.setTint(parseInt(this.currentColor.replace('#', '0x')));

        // Notify scene to update UI
        this.sceneRef.updateNextMarbleUI(this.nextColor);
    }
}
