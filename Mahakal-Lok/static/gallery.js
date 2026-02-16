
function dropdownMenu() {
    
    var x = document.getElementById("dropdownClick");
    
    if (x.className === "Navbar"){
      x.className += " responsive";
    } 
    
    else{
      x.className = "Navbar";
    }
  }


function Hide_Corridor_Images(){
    
    let Corridor_Folder = document.getElementById("Corridor_Folder");
    
    let Corridor_Images = document.getElementById("Corridor_Images");      
    if(Corridor_Images.style.display != "inline-block"){
      Corridor_Images.style.display ="inline-block";
    }
    else{
      Corridor_Images.style.display = "none";
    }
}
    
function Hide_Inauguration_Images(){
  let Inauguration_Folder = document.getElementById("Inauguration_Folder");
  
  let Inauguration_Images = document.getElementById("Inauguration_Images");
  
  
  if(Inauguration_Images.style.display != "inline-block"){
      Inauguration_Images.style.display ="inline-block";
    }
  else{
      Inauguration_Images.style.display = "none";
    }
}
    
function Hide_Statues_Images(){
    
    let Statues_Folder = document.getElementById("Statues_Folder");  
    
    let Statues_Images = document.getElementById("Statues_Images"); 
    
    if(Statues_Images.style.display != "inline-block"){
      Statues_Images.style.display ="inline-block";
    }
    else{
      Statues_Images.style.display = "none";
    }
}  

function Hide_Stambhas_Images(){
    let Stambhas_Folder = document.getElementById("Stambhas_Folder"); 
    
    let Stambhas_Images = document.getElementById("Stambhas_Images"); 
    
    if(Stambhas_Images.style.display != "inline-block"){
      Stambhas_Images.style.display ="inline-block";
    }
    else{
      Stambhas_Images.style.display = "none"
    }
  }
    
function Hide_Temple_Images(){
    let Temple_Folder = document.getElementById("Temple_Folder");   
     
    let Temple_Images = document.getElementById("Temple_Images");   
    
        
    if(Temple_Images.style.display != "inline-block"){
      Temple_Images.style.display ="inline-block";
    }
    else{
      Temple_Images.style.display = "none";
    }
    
}


