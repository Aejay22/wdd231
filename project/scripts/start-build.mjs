export function PopulateBuild(data, purposeData){
    // console.log(data);
    // console.log(purposeData);

    let _cpu  = "";
    function setCpu(cpu){
        _cpu = cpu
    }
    let _motherboard  = "";
    function setMotherBoard(cpu){
        _motherboard = cpu;
    }
    let _ram  = "";
    function setRam(cpu){
        _ram = cpu
    }
    let _gpu  = "";
    function setGpu(cpu){
        _gpu = cpu
    }
    let _storage  = "";
    function setStorage(cpu){
        _storage = cpu
    }
    let _psu  = "";
    function setPsu(cpu){
        _psu = cpu
    }
    let _case  = "";
    function setCase(cpu){
        _case = cpu
    }
    let _cooler  = "";
    function setCooler(cpu){
        _cooler = cpu
    }
    const params = new URLSearchParams(window.location.search);
    const suggestedId = params.get("suggestedId");

    let suggestedBuild = null;

    if (suggestedId !== null){
        suggestedBuild = purposeData.suggestedBuilds.find(build  => build.id === suggestedId);
        console.log(suggestedBuild.parts);
    }



    let generalDiv = document.createElement("div");
    let main = document.querySelector("main");

    let chooseHeader = document.createElement("h1");
    chooseHeader.textContent = "Choose Your Parts";
    let compatibilityHeader = document.createElement("h2");
    compatibilityHeader.textContent = "Compatibility";
    let compatibilityP = document.createElement("p");
    compatibilityP.textContent = "No issues found";

    function createComponentSection(name, paragraph, i, components, suggestedComponent){
        let cpuSelectPAndButton = document.createElement("div");

        let cpuDIv = document.createElement("div");
        let cpuHeader = document.createElement("h3");
        cpuHeader.textContent = name;

        let cpuName = document.createElement("p");
        cpuName.textContent = paragraph;

        let cpuSelectP = document.createElement("p");
        cpuSelectP.textContent = "";
        
        let cpuSelectArray = [];

        cpuSelectP.textContent = "Not selected";

        let cpuSelectButton = document.createElement("button");
        cpuSelectButton.textContent = "+Select";

        cpuSelectPAndButton.append(cpuSelectP, cpuSelectButton);
        let cpuSelectingItemDiv = document.createElement("div");
        
        components.forEach(cpu=>{
            let figure = document.createElement("figure");
            let figureCaption = document.createElement("figcaption");
            figureCaption.textContent = cpu.name;

            let label =  document.createElement("label");
            label.classList.add ("label");

            let radio = document.createElement("input");
            radio.type = "radio";
            radio.name = name;
            
            radio.value = cpu.id;
            radio.id = cpu.id;


            let image = document.createElement("img");
            image.src = cpu.image.file;
            image.alt = cpu.image.altText;
            image.loading = "lazy";
            image.classList.add("product");

            figure.appendChild(image);
            figure.appendChild(figureCaption);

            label.append(radio, figure);
            cpuSelectingItemDiv.appendChild(label);

            radio.addEventListener("change", ()=>{
                cpuSelectArray[0] = cpu.id;
                i(radio.id);
                cpuSelectP.textContent = cpu.name + " - selected";
            });
            if (suggestedComponent != null && suggestedComponent === cpu.id){
                radio.checked = true;
                i(radio.id)
                cpuSelectArray[0] = cpu.id
                cpuSelectP.textContent = cpu.name + " - selected"


            }

            if(Array.isArray(suggestedComponent)&&suggestedComponent.includes(cpu.id)){
                radio.checked = true;
                i(radio.id);
                cpuSelectP.textContent = cpu.name + " - selected"

            }

        });

        cpuSelectingItemDiv.hidden = true;
        cpuSelectButton.addEventListener("click", ()=>{
            if (cpuSelectingItemDiv.hidden){
                cpuSelectButton.textContent = "Collapse";
                cpuSelectingItemDiv.hidden = false;
            }
            else{
                cpuSelectingItemDiv.hidden = true;
                cpuSelectButton.textContent = "+Select";
            }
        });



        let hr1 = document.createElement("hr");

        cpuDIv.append(cpuHeader, cpuSelectPAndButton, cpuName, cpuSelectingItemDiv,hr1);
        return cpuDIv;

    }

    let buildButton = document.createElement("a");
    buildButton.textContent = "Build";
    buildButton.classList.add("build-button");

    let buildButtonDiv = document.createElement("div");
    buildButtonDiv.classList.add("build-div")
    buildButtonDiv.appendChild(buildButton),

    buildButton.addEventListener("click", (event)=>{
        if (_cpu === ""|| _motherboard === "" || _ram === "" ||_storage === "" || _psu === "" ){
            event.preventDefault();
            buildButton.href = "build.html#general";
            alert("Please select all required parts")
        }
        else{
            buildButton.href = `./final.html?cpu=${_cpu}&board=${_motherboard}&ram=${_ram}&gpu=${_gpu}&storage=${_storage}&psu=${_psu}&case=${_case}&cooler=${_cooler}`;
        }
    })

    
    generalDiv.append(
    createComponentSection("CPU", "Processor", setCpu, data.components.cpus, suggestedBuild?.parts.cpu),
    createComponentSection("Motherboard", "Main Board", setMotherBoard, data.components.motherboards, suggestedBuild?.parts.motherboard),
    createComponentSection("RAM", "Memory", setRam, data.components.rams, suggestedBuild?.parts.ram),
    createComponentSection("GPU", "Graphics Card", setGpu, data.components.gpus, suggestedBuild?.parts.gpu),
    createComponentSection("Storage", "SSD and Hard Drive", setStorage, data.components.storages, suggestedBuild?.parts.storage),
    createComponentSection("PSU", "Supply", setPsu, data.components.psus, suggestedBuild?.parts.psu),
    createComponentSection("Case", "Computer Case", setCase, data.components.cases, suggestedBuild?.parts.case),
    createComponentSection("CPU Cooler", "Cooler", setCooler, data.components.coolers, suggestedBuild?.parts.cooler),

    );
    generalDiv.id = "general";
    
    main.append(generalDiv, buildButtonDiv);


}