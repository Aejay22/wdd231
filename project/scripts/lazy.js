let images = document.querySelectorAll("img");
if (images){
    images.forEach(image=>{
        image.loading = "lazy";
    })
}
