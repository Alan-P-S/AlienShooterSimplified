export class deathAnimation{
    constructor(x,y){
        this.x=x;
        this.y=y;
        this.width=64;
        this.height=64;
        this.frameX=0;
        this.frameY=0;
        this.maxFrame=13;
        this.image=document.getElementById('death');
        this.fps =20;
        this.markedForDeletion=false;
        this.frameInterval=1000/this.fps;
        this.frameTimer=0;
    }

    update(deltaTime)
    {
        if(this.frameTimer>=this.frameInterval){
                this.frameX+=1;
                this.frameTimer=0;
        }else{
            this.frameTimer+=deltaTime;
        }
        if(this.frameX>this.maxFrame) this.markedForDeletion=true;
    }

    draw(context)
    {
        context.drawImage(this.image,this.frameX*this.width,this.frameY*this.height,this.width,this.height,this.x,this.y,this.width,this.height);

    }
}