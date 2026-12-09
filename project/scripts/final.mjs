export function GetAndPopulateFinal(data){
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
            local.forEach(build => {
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

                        figure.appendChild(image);
                        let figcaption = document.createElement("figcaption");
                        Object.entries(component).forEach(([cKey, cValue])=>{
                            if(cKey === "image"){
                                return;
                            }else{
                                if(Array.isArray(cValue)){
                                    let ul = document.createElement("ul");
                                    ul.textContent = cKey
                                    cValue.forEach(value=>{
                                        let li = document.createElement("li");
                                        li.textContent = value;
                                        ul.appendChild(li);
                                    });
                                    figcaption.appendChild(ul);
                                }else{
                                    let p = document.createElement("p");
                                    p.textContent = `${cKey} : ${cValue}`
                                    figcaption.appendChild(p);
                                }
                            }
                                
                
                        })
                        figure.appendChild(figcaption);
                        document.querySelector("main").appendChild(figure);
                    }
                    
                })
            

            });
    }else{
        let h1 = document.createElement("h1");
        h1.textContent = "You haven't built any PC";
        document.querySelector("main").appendChild(h1);

    }







}