export class Input{
    constructor(){
        this.keys=[]
        window.addEventListener('keydown',(e=>{
            if(e.key =='ArrowUp' | e.key =='ArrowDown' | e.key =='ArrowRight' | e.key =='ArrowLeft'| e.key=='w' && this.keys.indexOf(e.key)==-1){
                this.keys.push(e.key);
                console.log(this.keys);
            }    
        }))

        window.addEventListener('keyup',(e)=>{
            if(e.key=='ArrowUp' | e.key=='ArrowDown' | e.key =='ArrowLeft' | e.key =='ArrowRight' | e.key =='w'){
                this.keys.splice(this.keys.indexOf(e.key),1);
                console.log(this.keys);
            }
        })
    }
}