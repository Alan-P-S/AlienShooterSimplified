export class Player{
    constructor(game)
    {
        this.game = game;
        this.width=70;
        this.height=70;
        this.spriteWidth=900;
        this.spriteHeight=900;
        this.x=250-this.width/2; //gamewidth/2 - playerwidth/2
        this.y=500-this.height; //gameheight - playerheight
        this.speed=3;
        this.image=document.getElementById('player');
        this.fps=20;
        this.frameInterval=1000/this.fps;
        this.frameTimer=0;
        this.frameX=0;
        this.frameY=2;
        this.maxFrame=5;
    }
    update(deltaTime)
    {
        this.frameY=2; /// idle state
        this.maxFrame=5; // idle stateMaxFrame
        if(this.game.input.keys.includes('ArrowLeft'))
        {
            this.x-=this.speed;
            this.frameY=1;
            this.maxFrame=6;
        }
        if(this.game.input.keys.includes('ArrowRight'))
        {
            this.x+=this.speed;
            this.frameY=0;
            this.maxFrame=6;
        }
        
            
        
        
        if(this.frameTimer>this.frameInterval){
            if(this.frameX<this.maxFrame){
                this.frameX+=1;
                
            }
            else{
                this.frameX=0;
            }
            this.frameTimer=0;
            
        }else{
            this.frameTimer+=deltaTime
        }


        ///check wallcollision
        if(this.x+this.width>this.game.width)
        {
            this.x=this.game.width-this.width;
        }
        if(this.x<0)
        {
            this.x=0;
        }
        if(this.y+this.height>this.game.height)
        {
            this.y=this.game.height-this.height;
        }
        if(this.y<0)
        {
            this.y=0;
        }
    }
    draw(context)
    {
        context.drawImage(this.image,this.frameX*this.spriteWidth,this.frameY*this.spriteHeight,this.spriteWidth,this.spriteHeight,this.x,this.y,this.width,this.height);
    }
}