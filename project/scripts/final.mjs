export function GetAndPopulateFinal(data){
    let x = 0; 
    console.log(data);
    const params = new URLSearchParams(window.location.search);

    const _cpu = params.get("cpu");
    const _motherboard = params.get("board");
    const _ram = params.get("ram");
    const _gpu = params.get("gpu");
    const _storage = params.get("storage");
    const _psu = params.get("psu");
    const _case = params.get("case");
    const _cooler = params.get("cooler");



    if (_cpu !=null){
        let local = JSON.parse(localStorage.getItem("local") || "[]");

        
        let newLocal = {
            cpu: _cpu,
            motherboard: _motherboard,
            ram: _ram,
            gpu:  _gpu,
            storage: _storage,
            psu: _psu,
            case: _case,
            cooler: _cooler
        }
        if (JSON.stringify(newLocal) !== JSON.stringify(local[local.length-1])){
            local.push(newLocal);
            
            localStorage.setItem("local", JSON.stringify(local))
        }
        
    }
    let local = JSON.parse(localStorage.getItem("local"));
    if(local){
            let x1 = document.createElement("h1");
            
                    
            x1.textContent = "Your Builds Are As Follows"
            document.querySelector("main").appendChild(x1)
            local.forEach((build, index) => {
                let article = document.createElement("article");
                article.classList.add("final-article")

                

                let H2 = document.createElement("h2");
                H2.textContent = `Build ${index+1}`

                article.appendChild(H2);
                Object.entries(build).forEach(([key, value])=>{
                    console.log(key);
                    console.log(value);

                    const component = data.components[key+"s"].find(item=>{
                        return item.id === value;
                    });
                    console.log(component);
                    let figure = document.createElement("figure");
                    if(component){
                        let image = document.createElement("img");
                        image.src = component.image.file;
                        image.alt = component.image.altText;
                        image.width = 200;
                        image.height = 200;
                        
                        if(x < 0){
                            x++
                        }else{
                            image.loading = "lazy"
                        }

                        figure.appendChild(image);
                        let figcaption = document.createElement("figcaption");
                        Object.entries(component).forEach(([cKey, cValue])=>{
                            if(cKey === "image" || cKey === "id"){
                                return;
                            }else{
                                if(Array.isArray(cValue)){
                                    let ul = document.createElement("ol");
                                    let h3 = document.createElement("strong");
                                    h3.textContent = cKey.toUpperCase();
                                    figcaption.appendChild(h3);
                                    cValue.forEach(value=>{
                                        let li = document.createElement("li");
                                        li.textContent = value;
                                        ul.appendChild(li);
                                    });
                                    figcaption.appendChild(ul);
                                }else{
                                    let p = document.createElement("p");
                                    p.innerHTML = `${cKey.toUpperCase()} : <strong>${cValue}</strong>`
                                    figcaption.appendChild(p);
                                    
                                }
                            }
                                
                
                        })
                        figure.appendChild(figcaption);
                        figure.classList.add("final-figure");
                        article.appendChild(figure);
                    }
                    
                })
                document.querySelector("main").appendChild(article);


            });
    }else{
        let h1 = document.createElement("h1");
        h1.textContent = "You haven't built any PC";
        document.querySelector("main").appendChild(h1);

    }







}