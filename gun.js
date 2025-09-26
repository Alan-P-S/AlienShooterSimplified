import { Bullet } from "./bullet.js";

export class Gun
{
    constructor(game)
    {
        this.game=game;
        this.frameTimer=0;
        this.fps=10;
        this.frameInterval = 1000/this.fps;
    }
    update(input)
    {
        console.log(this.frameTimer);
        if(input.keys.includes('w'))
            {
             if(this.frameTimer>=this.frameInterval)
            {

                  this.game.bullets.push(new Bullet(this.game));
                  this.frameTimer=0;
             }
            else{
            this.frameTimer+=16;
            }
        }
        
       
    }
}