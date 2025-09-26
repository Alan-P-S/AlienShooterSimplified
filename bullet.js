import { deathAnimation } from "./deathAnimation.js";

export class Bullet{
    constructor(game){
        this.game=game;
        this.x=this.game.player.x;
        this.y=this.game.player.y;
        this.width=10;
        this.height=10;
        this.markedForDeletion=false;
        this.speed=15;
        
    }
    update(deltaTime)
    {
        this.y-=this.speed;
        this.checkCollision();
        
    }
    draw(context)
    {
        context.fillRect(this.x,this.y,this.width,this.height)
    }

    checkCollision()
    {
        this.game.enemies.forEach(enemy=>{
            if(enemy.x<this.x+this.width &&
                   enemy.x + enemy.width > this.x &&
                   enemy.y<this.y+this.height &&
                   enemy.y + enemy.height >this.y
                ){
                    this.markedForDeletion=true;
                    enemy.markedForDeletion=true;
                    this.game.deaths.push(new deathAnimation(enemy.x,enemy.y));
                    this.game.score+=1;
                }
        })
    }
}