
export function PopulatePurposePc(data, budgets, components, purposeE) {

    let section = document.createElement("section");

    let h1 = document.createElement("h1");
    h1.textContent = "TecHub";

    let h2 = document.createElement("h2");
    h2.textContent = "Build your dream PC. Pick the right Parts. No regrets";

    let p = document.createElement("p");
    p.textContent = "We will provide you with the right parts at the right price. DIY";

    let aStart = document.createElement("a");
    aStart.textContent = "Start Your build";
    aStart.href = "./build.html";

    let divPurpose = document.createElement("div");


    let purposeHeading = document.createElement("h2");
    purposeHeading.textContent = "Suggested";

    let purposeP = document.createElement("p");
    purposeP.textContent = "Why do you need a PC?";

    let purposeEM = document.createElement("em");
    purposeEM.textContent = "Below are a list of Suggested prebuilt pc. Check them out.";

   section.appendChild(h1);
   section.appendChild(h2);
   section.appendChild(p);
   section.appendChild(aStart);

   divPurpose.appendChild(purposeHeading);
   divPurpose.appendChild(purposeP);
   divPurpose.appendChild(purposeEM);

   let gather = document.createElement("div");
   gather.classList.add("make")

   data.suggestedBuilds.forEach(build=>{
        let cards = document.createElement("article");
        build.purposes.forEach(purpose=>{
            cards.classList.add(purpose);
        })

        let aCard = document.createElement("a");
        aCard.href = `./build.html?suggestedId=${build.id}`;


        let cardImg = document.createElement("img");
        cardImg.src = build.image.file;
        cardImg.alt = build.image.altText;
        cardImg.width = 373;
        cardImg.height = 373;
        cardImg.loading = "lazy";

        let cardH3 = document.createElement("h3");
        cardH3.textContent = build.name;

        



        let price = document.createElement("strong");



        budgets.budgets.forEach(budget=>{
            if (budget.id === build.budgetId){
                // console.log("fiund")
                let minPrice = Number(budget.minAmount).toLocaleString("en-NG",{
                    style: "currency",
                    currency: budget.currency
                });

                let maxPrice = Number(budget.maxAmount).toLocaleString("en-NG",{
                    style: "currency",
                    currency: budget.currency
                });
                
                price.textContent = `${minPrice} - ${maxPrice}`;
            }
        });

        aCard.appendChild(cardImg);
        aCard.appendChild(cardH3);


        let olStuff = document.createElement("ol");

        Object.entries(build.parts).forEach(([partId, part]) =>{
            // console.log(partId);
            let partIdPlusS = partId+"s";
            // console.log(partIdPlusS)

            // console.log(part);
            if (part){
                
                // console.log(components.components);
                if (partId !== "storage"){
                    components.components[partIdPlusS].forEach(component =>{
                        if (part === component.id){
                            let liStuff = document.createElement("li")
                            // console.log(component);
                            liStuff.textContent = partId.toUpperCase() + ": " +component.name;
                            olStuff.appendChild(liStuff);
                        }    
                    });
                }else{
                    let divStorage = document.createElement("div");
                    let ulStuff = document.createElement("ul");
                    let pStuff = document.createElement("p");
                    pStuff.textContent = partId.toUpperCase() +":";
                    part.forEach(p=>{
                        components.components.storages.forEach(s=>{
                            if(p === s.id){
                                let liULStuff = document.createElement("li");
                                liULStuff.textContent = s.name;
                                ulStuff.appendChild(liULStuff);
                            }
                        })
                    })
                    divStorage.appendChild(pStuff);
                    divStorage.appendChild(ulStuff);

                    let liStorage = document.createElement("li");
                    liStorage.appendChild(divStorage);

                    olStuff.appendChild(liStorage);
                }
            
            }
        });

        aCard.appendChild(olStuff);


        aCard.appendChild(price);

        cards.appendChild(aCard);
        
        gather.appendChild(cards)

        
    });
    divPurpose.appendChild(gather);



    let divPurposeE = document.createElement("div");


    let purposeEHeading = document.createElement("h2");
    purposeEHeading.textContent = "Purpose";

    let PurposeP = document.createElement("p");
    PurposeP.textContent = "Why do you need a PC?, What do you need this PC for?";

    let PurposeEM = document.createElement("em");
    PurposeEM.textContent = "Below are a list of Reasons why people would build a pc. Check them out.";

    divPurposeE.appendChild (purposeEHeading);
    divPurposeE.appendChild(PurposeP);
    divPurposeE.appendChild(PurposeEM);
    
    let gatherArticle = document.createElement("div");
    gatherArticle.classList.add("make")

    purposeE.purposes.forEach(purpose=>{
        let PurposeEArticle = document.createElement("article");
        


        let seeMore = document.createElement("button");
        seeMore.textContent = "See More";
        seeMore.type = "button";

        let red = document.createElement("a");
        red.textContent = "View Recommendation";
        red.href = "#";
        red.classList.add("recommendation");
        red.addEventListener("click", (event)=>{
            event.preventDefault();

            document.querySelector(`.${purpose.id}`).scrollIntoView({
                behavior:"smooth"
            })
        })

        

        let PurposeEH3 = document.createElement("h3");
        PurposeEH3.textContent = purpose.name;

        let purposeImg = document.createElement("img");
        purposeImg.src = purpose.image.file;
        purposeImg.alt = purpose.image.altText;
        purposeImg.width = 200;
        purposeImg.height = 150;
        if (purpose.image.file.endsWith("gaming.webp")) {
            purposeImg.loading = "eager";
            purposeImg.fetchPriority = "high";
        } else {
            purposeImg.loading = "lazy";
        }
        

        let purposeDescription = document.createElement("p");
        purposeDescription.textContent = purpose.description;

        let fig = document.createElement("figure");
        let figCaption = document.createElement("figcaption");
        figCaption.appendChild(PurposeEH3);
        figCaption.appendChild(purposeDescription);
        figCaption.appendChild(red);
        figCaption.appendChild(seeMore);

        fig.appendChild(purposeImg);

        let table = document.createElement("table");
        let thead = document.createElement("thead");
        let tbody = document.createElement("tbody");

        thead.innerHTML = `
            <tr>
                <th>Component</th>
                <th>Requirement</th>
            </tr>
        `;

        let cpu = purpose.requirements.cpuCores;
        let ram = purpose.requirements.ramGB;
        let gpuRequired = purpose.requirements.gpuRequired;
        let gpuVram = purpose.requirements.gpuVramGB;
        let storage = purpose.requirements.storageGB;
        let preStorage = purpose.requirements.preferredStorage;

        let statement = ""
        if(gpuRequired){
            statement = "Required"
        }
        else{
            statement = "Not Required"
        }

        tbody.innerHTML = `
            <tr>
                <th>CPU</th>
                <td>${cpu}+ cores</td>
            </tr>
            <tr>
                <th>GPU</th>
                <td>${statement}</td>
            </tr>
            <tr>
                <th>GPU VRAM</th>
                <td>${gpuVram}+ GB</td>
            </tr>
            <tr>
                <th>RAM</th>
                <td>${ram}+ GB</td>
            </tr>
            <tr>
                <th>Storage</th>
                <td>${storage}+ GB</td>
            </tr>
            <tr>
                <th>Storage Type</th>
                <td>${preStorage}</td>
            </tr>
        `;

        table.appendChild(thead);
        table.appendChild(tbody);

        let dialog = document.createElement("dialog");
        let closeDialog = document.createElement("button");
        closeDialog.textContent = "Close";
        closeDialog.type = "button";
        closeDialog.addEventListener("click", ()=>{
            dialog.close();
        })
        dialog.appendChild(table);
        dialog.appendChild(closeDialog);

        seeMore.addEventListener("click", ()=>{
            dialog.showModal();
        });
        dialog.addEventListener("click", (event)=>{
            if(event.target === dialog){
                dialog.close();
            }
        })


        
        fig.appendChild(figCaption);

        PurposeEArticle.appendChild(fig);
        PurposeEArticle.appendChild(dialog);
    
        gatherArticle.appendChild(PurposeEArticle);

        divPurposeE.appendChild(gatherArticle);


    });

    section.appendChild(divPurposeE)




    section.appendChild(divPurpose);



    let main = document.querySelector("main");
    main.appendChild(section);
}