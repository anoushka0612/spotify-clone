var headings = document.querySelectorAll(".underline-hover a").length;
for(var i=0;i<headings;i++){
    document.querySelectorAll(".underline-hover a")[i].addEventListener("mouseover",function(){
        this.style.textDecoration = "underline";
        this.style.color="white";
    })
    document.querySelectorAll(".underline-hover a")[i].addEventListener("mouseleave",function(){
        this.style.textDecoration = "none";
        if(this.classList.contains("nav-link") || this.classList.contains("remove-underline")){
            this.style.color="#939088";
        }
    })
    
}
var buttons = document.querySelectorAll(".pop-btn").length;
for(var i=0;i<buttons;i++){
    document.querySelectorAll(".pop-btn")[i].addEventListener("mouseover",function(){
        this.style.transform="scale(1.1,1.05)";
        this.style.borderColor="white";
        if(this.classList.contains("btn")){
            this.style.backgroundColor="white";
            this.style.color="black";
        }
    })
    document.querySelectorAll(".pop-btn")[i].addEventListener("mouseleave",function(){
        this.style.transform="scale(1,1)";
        this.style.borderColor="#939088";
    })
}