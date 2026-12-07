export function PopulatePurposePc(data, budgets, components) {
    console.log(data);
    console.log(budgets);
    console.log(components);

    let section = document.createElement("section");

    let h1 = document.createElement("h1");
    h1.textContent = "TecHub";

    let h2 = document.createElement("h2");
    h2.textContent = "Build your dream PC. Pick the right Parts. No regrets";

    let p = document.createElement("p");
    p.textContent = "We will provide you with the right parts at the right price. DIY";

    let aStart = document.createElement("a");
    aStart.textContent = "Start Your build";
    aStart.href = "build.html";

    let divPurpose = document.createElement("div");


    let purposeHeading = document.createElement("h2");
    purposeHeading.textContent = "Purpose";

    let purposeP = document.createElement("p");
    purposeP.textContent = "Why do you need a PC?";

    let purposeEM = document.createElement("em");
    purposeEM.textContent = "Below are a list of pc by purpose. These are pre built pcs.";

   section.appendChild(h1);
   section.appendChild(h2);
   section.appendChild(p);
   section.appendChild(aStart);

   divPurpose.appendChild(purposeHeading);
   divPurpose.appendChild(purposeP);
   divPurpose.appendChild(purposeEM);

   let gather = document.createElement("div");

   data.suggestedBuilds.forEach(build=>{
        let cards = document.createElement("article");

        let aCard = document.createElement("a");
        aCard.href = `final-pc.html?id=${build.id}`;

        let cardImg = document.createElement("img");
        cardImg.src = build.image.file;
        cardImg.alt = build.image.altaText;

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

        Object.entries(build.parts).forEach(([partId, part]) =>{
            // console.log(partId);
            let partIdPlusS = partId+"s";
            // console.log(partIdPlusS)

            // console.log(part);
            if (part){
                if (partId != "storage" || partId != "cooler"){
                    // console.log(components.components);
                    components.components[partIdPlusS].forEach()
                }
            }
        });


        aCard.appendChild(price);

        cards.appendChild(aCard);
        
        gather.appendChild(cards)

        
    });
    divPurpose.appendChild(gather);

    section.appendChild(divPurpose);



    let main = document.querySelector("main");
    main.appendChild(section);
}