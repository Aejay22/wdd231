export function PopulateBuild(data, purposeData){
    // console.log(data);
    // console.log(purposeData);


    const params = new URLSearchParams(window.location.search);
    const suggestedId = params.get("suggestedId");

    let suggestedBuild = "";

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

    function createComponentSection(name, paragraph, components, suggestedComponent){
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

            let label =  document.createElement("label");

            let radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "cpu";
            
            radio.value = cpu.id;
            radio.id = cpu.id;

            let name = document.createElement("h3");
            name.textContent = cpu.name;

            let image = document.createElement("img");
            image.src = cpu.image.file;
            image.alt = cpu.image.altText;

            label.append(radio, image, name);
            cpuSelectingItemDiv.appendChild(label);

            radio.addEventListener("change", ()=>{
                cpuSelectArray[0] = cpu.id;
                cpuSelectP.textContent = cpu.name;
            });
            if (suggestedComponent != null && suggestedComponent === cpu.id){
                radio.checked = true;
                cpuSelectArray[0] = cpu.id

            }

            if(Array.isArray(suggestedComponent)&&suggestedComponent.includes(cpu.id)){
                radio.checked = true;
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

    generalDiv.append(
    createComponentSection("CPU", "Processor", data.components.cpus, suggestedBuild?.parts.cpu),
    createComponentSection("Motherboard", "Main Board", data.components.motherboards, suggestedBuild?.parts.motherboard),
    createComponentSection("RAM", "Memory", data.components.rams, suggestedBuild?.parts.ram),
    createComponentSection("GPU", "Graphics Card", data.components.gpus, suggestedBuild?.parts.gpu),
    createComponentSection("Storage", "SSD and Hard Drive", data.components.storages, suggestedBuild?.parts.storage),
    createComponentSection("PSU", "Supply", data.components.psus, suggestedBuild?.parts.psu),
    createComponentSection("Case", "Computer Case", data.components.cases, suggestedBuild?.parts.case),
    createComponentSection("CPU Cooler", "Cooler", data.components.coolers, suggestedBuild?.parts.cooler),

    )
    
    main.appendChild(generalDiv);


}