class HelpScene
{
    constructor(game)
    {
        this.game = game;
        /**/
        this.backButtonPos = { 
            x: this.game.canvas.width - 40, 
            y: this.game.canvas.height - 16,
            width: 40,
            height: 16
        };
    }

    enter()
    {

    }

    exit()
    {

    }

    update(keys)
    {
        if(keys.isDown("Enter") || keys.wasPressed(this.backButtonPos))
        {
            this.game.changeScene(1);
        }
    }

    draw(ctx, images)
    {
        ctx.fillStyle = "#CCFFFF";
        ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height);

        ctx.drawImage(images["helpTitle"], 0, 0);

        ctx.drawImage(images["helpContent"], 5, 45);

        ctx.drawImage(images["sfkBack"], this.backButtonPos.x, this.backButtonPos.y);
    }
}

export default HelpScene;