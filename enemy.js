export class Enemy{
    constructor(game){
        this.game=game;
        this.width=64;
        this.height=64;
        this.x=Math.random()*(this.game.width-this.width);
        this.y=-50;
        this.image=document.getElementById('enemy');
        this.speed = this.game.enemySpeed;
        this.markedForDeletion=false;
        this.fps=20;
        this.frameInterval=1000/this.fps;
        this.frameTimer=0;
        this.frameX=0;
        this.frameY=0;
    }

    update(deltaTime){
        
        
        if(this.frameTimer>this.frameInterval){
            if(this.frameX<7){
                this.frameX+=1;
                
            }
            else{
                this.frameX=0;
            }
            this.frameTimer=0;
            
        }else{
            this.frameTimer+=deltaTime
        }

        if(this.y>this.game.height-this.width){
            this.game.gameOver=true;
        }
        this.y+=this.speed;
    }

    draw(context){
        console.log("working");
        context.drawImage(this.image,this.frameX*this.width,this.frameY*this.height,this.width,this.height,this.x,this.y,this.width,this.height);
    }
}