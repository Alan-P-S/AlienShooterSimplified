import { Enemy } from "./enemy.js";
import { Gun } from "./gun.js";
import { Input } from "./input.js";
import { Player } from "./player.js";


const canvas = document.getElementById('canvas');
const WIDTH = 500;
const HEIGHT = 500;
canvas.width = WIDTH;
canvas.height = HEIGHT;
const ctx = canvas.getContext('2d');

class Game
{
    constructor()
    {
        this.player = new Player(this);
        this.input = new Input();
        this.bullets = [];
        this.enemies=[];
        this.deaths=[];
        this.gun = new Gun(this);
        this.width = WIDTH;
        this.height = HEIGHT;
        this.gameOver=false;
        this.enemyTimer=0;
        this.enemySpeed=1;
        this.enemyInterval=1000;
        this.score=0;
        this.hardness=10;
    }
    update(deltaTime)
    {
        this.player.update(deltaTime);
        this.gun.update(this.input);
        
        
        this.bullets=this.bullets.filter(b=>!b.markedForDeletion);
        this.enemies=this.enemies.filter(e=>!e.markedForDeletion);
        this.deaths=this.deaths.filter(d=>!d.markedForDeletion);
        //Update Bullets
        this.bullets.forEach(b=>{b.update(deltaTime)});
        this.enemies.forEach(e=>{e.update(deltaTime)});
        this.deaths.forEach(d=>{d.update(deltaTime)});

        this.hardness+=0.01;
        
    }
    draw(context)
    {
        this.player.draw(context);

        

        //Draw Bullets
        this.bullets.forEach(b=>{b.draw(context)});
        this.enemies.forEach(e=>{e.draw(context)});
        this.deaths.forEach(d=>{d.draw(context)});

        if(this.enemyTimer>=this.enemyInterval && Math.random()>0.8){
            this.enemyTimer=0;
            this.enemies.push(new Enemy(this));
            
        }
        else{
            this.enemyTimer+=this.hardness;
        }

        context.font = "20px Arial";
        context.fillText(`Aliens Killed: ${this.score}`,20,50);
    }
}

let game = new Game();
let deltaTime = 0;
let lastTime = 0;
function animate(timestamp)
{
    
    ctx.clearRect(0,0,WIDTH,HEIGHT);
    deltaTime = timestamp - lastTime;
    lastTime = timestamp;
    game.update(deltaTime);
    game.draw(ctx);

    if(!game.gameOver)requestAnimationFrame(animate);
}


animate(0);